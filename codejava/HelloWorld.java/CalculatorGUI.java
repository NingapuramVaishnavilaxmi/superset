import javax.swing.*;
import java.awt.event.*;

public class CalculatorGUI extends JFrame implements ActionListener {

    JTextField num1, num2, result;
    JButton add, sub, mul, div;

    CalculatorGUI() {
        setTitle("Simple Calculator");
        setSize(350, 250);
        setLayout(null);

        JLabel l1 = new JLabel("First Number:");
        l1.setBounds(20, 20, 100, 25);
        add(l1);

        num1 = new JTextField();
        num1.setBounds(130, 20, 150, 25);
        add(num1);

        JLabel l2 = new JLabel("Second Number:");
        l2.setBounds(20, 60, 100, 25);
        add(l2);

        num2 = new JTextField();
        num2.setBounds(130, 60, 150, 25);
        add(num2);

        add = new JButton("+");
        add.setBounds(20, 100, 60, 30);
        add(add);

        sub = new JButton("-");
        sub.setBounds(90, 100, 60, 30);
        add(sub);

        mul = new JButton("*");
        mul.setBounds(160, 100, 60, 30);
        add(mul);

        div = new JButton("/");
        div.setBounds(230, 100, 60, 30);
        add(div);

        JLabel l3 = new JLabel("Result:");
        l3.setBounds(20, 150, 100, 25);
        add(l3);

        result = new JTextField();
        result.setBounds(130, 150, 150, 25);
        result.setEditable(false);
        add(result);

        add.addActionListener(this);
        sub.addActionListener(this);
        mul.addActionListener(this);
        div.addActionListener(this);

        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setVisible(true);
    }

    public void actionPerformed(ActionEvent e) {
        double a = Double.parseDouble(num1.getText());
        double b = Double.parseDouble(num2.getText());
        double r = 0;

        if (e.getSource() == add)
            r = a + b;
        else if (e.getSource() == sub)
            r = a - b;
        else if (e.getSource() == mul)
            r = a * b;
        else if (e.getSource() == div)
            r = a / b;

        result.setText(String.valueOf(r));
    }

    public static void main(String[] args) {
        new CalculatorGUI();
    }
}