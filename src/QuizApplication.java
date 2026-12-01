import java.util.Scanner;
public class QuizApplication {
    
    public static String displayMenu(Scanner sc){
        
        System.out.println("================================");
        System.out.println("How well do you know Lucky?");
        System.out.println("================================");
        System.out.println();
        System.out.println("Welcome to the quiz! Test your knowledge about Lucky.");
        System.out.println("--------------- INSTRUCTIONS ---------------");
        System.out.println("1. There are 10 questions in this quiz.");
        System.out.println("2. Choose one option: A, B, C, or D.");
        System.out.println("3. Each correct answer gives you 1 point.");
        System.out.println("4. Your final score and percentage will be shown at the end.");
        System.out.println("5. Choose carefully... there are no second chances! 😈");
        System.out.println("---------------------------------------------");
        System.out.println();
        System.out.print("Enter your name: ");
        String name = sc.nextLine();
        return name;
    }

    public static int playQuiz(
        Scanner sc,
        String[] questions,
        String[] options,
        char[] answers) {
        int score = 0;
        
    for(int i=0;i<questions.length;i++){
        System.out.println();
    System.out.println("========================================");
    System.out.println("Question " + (i + 1));
    System.out.println("========================================");
    System.out.println(questions[i]);
    System.out.println(options[i]);
    System.out.println();
        
        char userAnswer;

        do {

            System.out.print("Enter your answer (A/B/C/D): ");
            userAnswer = Character.toUpperCase(sc.next().charAt(0));

            if(userAnswer != 'A' && userAnswer != 'B' &&
            userAnswer != 'C' && userAnswer != 'D') {

                System.out.println("Invalid option! Please enter A, B, C or D.");

            }

        } while(userAnswer != 'A' && userAnswer != 'B' &&
                userAnswer != 'C' && userAnswer != 'D');
        if(userAnswer==answers[i]){
            System.out.println("Correct answer!");
            score++;
        }else{
            System.out.println("Wrong answer!");
            System.out.println("The correct answer is :"+answers[i]);
        }
    }
    return score;
}
    public static void showResult(String name, int score, int totalQuestions) {
    System.out.println();
    System.out.println("==============================");
    System.out.println("       QUIZ FINISHED!");
    System.out.println("==============================");

    System.out.println("Player : " + name);
    System.out.println("Score  : " + score + "/" + totalQuestions);
    double percentage = (score * 100.0) / totalQuestions;
    System.out.println("Percentage: " + percentage + "%");
    if (percentage == 100) {
    System.out.println("Grade      : A+");
    System.out.println("🏆Are you my diary?how do you know me so well?🤍");
    }
    else if (percentage >= 90) {
        System.out.println("Grade      : A");
        System.out.println("🌟Impressive! you know me so well!❤️");
    }
    else if (percentage >= 80) {
        System.out.println("Grade      : B");
        System.out.println("😊YOu are one of my closest friends!🩷");
    }
    else if (percentage >= 70) {
        System.out.println("Grade      : C");
        System.out.println("👍Nice Try! There's still more to learn.🩵");
    }
    else if (percentage >= 60) {
        System.out.println("Grade      : D");
        System.out.println("😅Time to know Lucky a little better.💚");
    }
    else {
        System.out.println("Grade      : E");
        System.out.println("😅Better luck next time!🤎");
    }

        if(score==totalQuestions){
        System.out.println("Congratulations! You answered all questions correctly!");
    }else if(score>=totalQuestions/2){
        System.out.println("Good Job! You answered more than half of the questions correctly.");
    }else{
        System.out.println("Better luck next time!");
    }
    System.out.println("==============================");
}
    public static void main(String[] args) {
    Scanner sc =new Scanner(System.in);
    String name = displayMenu(sc);

    String[] questions={
        "What do I do in my free time?",
        "What is my favorite color?",
        "What is my favorite food?",
        "How many hours do I sleep in a day?",
        "What is my most favorite thing to do?",
        "When was my birthday?",
        "What is my dream place to visit?",
        "What do I like to wear mostly?",
        "What flavour of ice cream do I like the most?",
        "What is my favorite spot at uni?",
    };
    String[] options={
        " A.sleeping\n B.playing\n C.reading\n D.watching TV",
        " A.Blue\n B.Red\n C.Green\n D.Yellow",
        " A.Panipuri\n B.Biriyani\n C.chocolates\n D.noodles",
        " A.6 hours\n B.7 hours\n C.8 hours\n D.9 hours",
        " A.Gossipping\n B.Being silent\n C.Eating\n D.Irritating people",
        " A.September 16\n B.September 17\n C.September 18\n D.September 19",
        " A.Paris\n B.Korea\n C.New York\n D.Switzerland",
        " A.Minimalist\n B.Casual\n C.Formal\n D.Sporty",
        " A.Chocolate\n B.Vanilla\n C.Butterscotch\n D.Mango",
        " A.Library\n B.Food Court\n C.Playground\n D.Classroom",
    };
    char[] answers={'B','D','A','C','A','B','A','B','C','B'};
    int score=playQuiz(sc,questions,options,answers);
    showResult(name, score, questions.length);
    sc.close();
    }
}

    