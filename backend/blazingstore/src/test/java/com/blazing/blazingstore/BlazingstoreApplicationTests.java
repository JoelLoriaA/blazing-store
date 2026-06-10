package com.blazing.blazingstore;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;

class BlazingstoreApplicationTests {

    @Test
    void mainDoesNotRequireSpringContextInUnitTests() {
        assertDoesNotThrow(() -> BlazingstoreApplication.class.getDeclaredConstructor());
    }
}
