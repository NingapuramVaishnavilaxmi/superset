public class TypeCastingExample {
    public static void main(String[] args) {

        double d = 25.89;
        int i = (int) d;

        int num = 50;
        double d2 = (double) num;

        System.out.println("Double Value: " + d);
        System.out.println("Double to Int: " + i);

        System.out.println("Integer Value: " + num);
        System.out.println("Int to Double: " + d2);
    }
}