package com.example.demo.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class SwaggerConfig {
    
    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
            .info(new Info()
                .title("Mobile Plan Management - Plan Service")
                .version("1.0.0")
                .description("REST API for Plan Management with Orders, Payments & Activation (Sprint 6)")
                .contact(new Contact()
                    .name("Development Team")
                    .email("dev@mobileplans.com")
                    .url("https://mobileplans.com")))
            .addSecurityItem(new SecurityRequirement().addList("bearer"))
            .components(new io.swagger.v3.oas.models.Components()
                .addSecuritySchemes("bearer", new SecurityScheme()
                    .type(SecurityScheme.Type.HTTP)
                    .scheme("bearer")
                    .bearerFormat("JWT")
                    .description("JWT Token from User Service")));
    }
}
