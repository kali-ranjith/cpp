#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(){
    srand(time(0));

    while (true)
    {
        char choice;

        printf("enter your choice(rock/paper/scissor):");
        scanf("%c \n",&choice);

        char game [3][15]={"rock","paper","scissor"};

        
        int Ai = rand() % 3;

        printf("computer chose: %s\n",game[Ai]);
        
            
    }
    
    
    return 0;
}