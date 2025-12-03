#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <string.h>

int main() {
    srand(time(0));

    int ai = 0;
    int player = 0;


    while (1) {
        char choice[15];


        printf("AI :",ai , "Player : ",player);
        
        printf("Enter your choice (rock/paper/scissor): ");
        scanf("%14s", choice);

        char game[3][15] = {"rock", "paper", "scissor"};
        int Ai = rand() % 3;

        if(choice== "rock" && game[Ai] == "paper"){
            player++;
        }
        else if (choice== "rock" && game[Ai] == "scissor")
        {
            player++;
        }

        

        printf("Computer chose: %s\n", game[Ai]);

        // Example logic: break if input is "quit"
        if (strcmp(choice, "quit") == 0)
            break;
    }

    return 0;
}
