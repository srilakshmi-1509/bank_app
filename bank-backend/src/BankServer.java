import com.sun.net.httpserver.*;
import java.io.*;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.*;
 
public class BankServer {
 
    // Store users and their credentials
    private static Map<String, String> users = new HashMap<>();
 
    // Store bank accounts: accountId -> Account object
    private static Map<Integer, Account> accounts = new HashMap<>();
 
    // Store which user owns which accounts
    private static Map<String, List<Integer>> userAccounts = new HashMap<>();
 
    private static int accountCounter = 1000;
 
    public static void main(String[] args) throws IOException {
        HttpServer server = HttpServer.create(new InetSocketAddress(8080), 0);
 
        server.createContext("/register", new RegisterHandler());
        server.createContext("/login", new LoginHandler());
        server.createContext("/createAccount", new CreateAccountHandler());
        server.createContext("/view", new ViewAccountHandler());
        server.createContext("/deposit", new DepositHandler());
        server.createContext("/withdraw", new WithdrawHandler());
        server.createContext("/balance", new BalanceHandler());
        server.createContext("/history", new HistoryHandler());
 
        server.setExecutor(null);
        System.out.println(" Bank Server running on http://localhost:8080");
        server.start();
    }
 
    // Utility: read request body
    static String readBody(InputStream is) throws IOException {
        return new String(is.readAllBytes(), StandardCharsets.UTF_8);
    }
 
    // Utility: send response with CORS enabled
    static void sendResponse(HttpExchange exchange, String response) throws IOException {
        exchange.getResponseHeaders().add("Access-Control-Allow-Origin", "*");
        exchange.sendResponseHeaders(200, response.getBytes().length);
        OutputStream os = exchange.getResponseBody();
        os.write(response.getBytes());
        os.close();
    }
 
    // ===== Handlers =====
 
    static class RegisterHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String body = readBody(exchange.getRequestBody());
            String[] parts = body.replace("{", "").replace("}", "").replace("\"", "").split(",");
            String username = "", password = "";
            for (String part : parts) {
                if (part.contains("username")) username = part.split(":")[1].trim();
                if (part.contains("password")) password = part.split(":")[1].trim();
            }
            if (users.containsKey(username)) {
                sendResponse(exchange, " User already exists!");
            } else {
                users.put(username, password);
                userAccounts.put(username, new ArrayList<>());
                sendResponse(exchange, "User registered successfully!");
            }
        }
    }

    static class LoginHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String body = readBody(exchange.getRequestBody());
            String[] parts = body.replace("{", "").replace("}", "").replace("\"", "").split(",");
            String username = "", password = "";
            for (String part : parts) {
                if (part.contains("username")) username = part.split(":")[1].trim();
                if (part.contains("password")) password = part.split(":")[1].trim();
            }
            if (users.containsKey(username) && users.get(username).equals(password)) {
                sendResponse(exchange, " Login successful!");
            } else {
                sendResponse(exchange, " Invalid username or password");
            }
        }
    }
 
    static class CreateAccountHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
    
            String body = readBody(exchange.getRequestBody());
            String username = body.replace("{", "").replace("}", 
            "").replace("\"", "")
                                  .split(":")[1].trim();
 
            if (!users.containsKey(username)) {
                sendResponse(exchange, "User not found, please register first");
                return;
            }
 
            int accountId = ++accountCounter;
            Account account = new Account(accountId, username, 0.0);
            accounts.put(accountId, account);
            userAccounts.get(username).add(accountId);
 
            sendResponse(exchange, "Account created with ID: " + accountId);
        }
    }
 
    static class ViewAccountHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String query = exchange.getRequestURI().getQuery();
            int accountId = Integer.parseInt(query.split("=")[1]);
 
            Account acc = accounts.get(accountId);
            if (acc == null) {
                sendResponse(exchange, " Account not found");
            } else {
                sendResponse(exchange, acc.toString());
            }
        }
    }
 
    static class DepositHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String body = readBody(exchange.getRequestBody());
            String[] parts = body.replace("{", "").replace("}", "").replace("\"", "").split(",");
            int accountId = 0;
            double amount = 0;
            for (String part : parts) {
                if (part.contains("accountId")) accountId = Integer.parseInt(part.split(":")[1].trim());
                if (part.contains("amount")) amount = Double.parseDouble(part.split(":")[1].trim());
            }
 
            Account acc = accounts.get(accountId);
            if (acc == null) {
                sendResponse(exchange, "Account not found");
            } else {
                acc.deposit(amount);
                sendResponse(exchange, "✅ Deposited " + amount + ", New Balance: " + acc.getBalance());
            }
        }
    }
 
    static class WithdrawHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String body = readBody(exchange.getRequestBody());
            String[] parts = body.replace("{", "").replace("}", "").replace("\"", "").split(",");
            int accountId = 0;
            double amount = 0;
            for (String part : parts) {
                if (part.contains("accountId")) accountId = Integer.parseInt(part.split(":")[1].trim());
                if (part.contains("amount")) amount = Double.parseDouble(part.split(":")[1].trim());
            }
 
            Account acc = accounts.get(accountId);
            if (acc == null) {
                sendResponse(exchange, "Account not found");
            } else if (acc.getBalance() < amount) {
                sendResponse(exchange, " Insufficient funds");
            } else {
                acc.withdraw(amount);
                sendResponse(exchange, "Withdrawn " + amount + ", New Balance: " + acc.getBalance());
            }
        }
    }
 
    static class BalanceHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String query = exchange.getRequestURI().getQuery();
            int accountId = Integer.parseInt(query.split("=")[1]);
 
            Account acc = accounts.get(accountId);
            if (acc == null) {
                sendResponse(exchange, "Account not found");
            } else {
                sendResponse(exchange, " Balance for account " + accountId + " = " + acc.getBalance());
            }
        }
    }
 
    static class HistoryHandler implements HttpHandler {
        @Override
        public void handle(HttpExchange exchange) throws IOException {
            String query = exchange.getRequestURI().getQuery();
            int accountId = Integer.parseInt(query.split("=")[1]);
 
            Account acc = accounts.get(accountId);
            if (acc == null) {
                sendResponse(exchange, " Account not found");
            } else {
                sendResponse(exchange, " Transaction History:\n" + String.join("\n", acc.getHistory()));
            }
        }
    }
}
 