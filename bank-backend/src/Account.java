import java.util.*;
 
public class Account {
    private int id;
    private String owner;
    private double balance;
    private List<String> history = new ArrayList<>();
 
    public Account(int id, String owner, double balance) {
        this.id = id;
        this.owner = owner;
        this.balance = balance;
        history.add("Account created with balance " + balance);
    }
 
    public int getId() { return id; }
    public String getOwner() { return owner; }
    public double getBalance() { return balance; }
    public List<String> getHistory() { return history; }
 
    public void deposit(double amount) {
        balance += amount;
        history.add("Deposited " + amount + " | Balance: " + balance);
    }
 
    public void withdraw(double amount) {
        balance -= amount;
        history.add("Withdrew " + amount + " | Balance: " + balance);
    }
 
    @Override
    public String toString() {
        return "Account{id=" + id + ", owner='" + owner + "', balance=" + balance + "}";
    }
}
 
