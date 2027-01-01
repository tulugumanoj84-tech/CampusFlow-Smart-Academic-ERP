
package com.smartacademic.erp.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initializeApplication() {
        return args -> {
            // No default users or demo records are created.
            // Accounts should be created through the authorized
            // administrator workflow.
        };
    }
}
