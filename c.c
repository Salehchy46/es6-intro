#include <stdio.h>

// Define a struct with different data types
struct MixedData {
    int integer;
    float decimal;
    char character;
};

int main() {
    // Create an array of structs
    struct MixedData dataArray[3] = {
        {1, 1.5, 'A'},
        {2, 2.5, 'B'},
        {3, 3.5, 'C'}
    };

    // Access elements
    for (int i = 0; i < 3; i++) {
        printf("Integer: %d, Float: %.2f, Char: %c\n", dataArray[i].integer, dataArray[i].decimal, dataArray[i].character);
    }

    return 0;
}
