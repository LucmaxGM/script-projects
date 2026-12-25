package com.actividad.api_swagger;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/saludos")
@Tag(name = "Saludos", description = "Endpoints para probar el funcionamiento de la API y Swagger")
public class SaludoController {

    @GetMapping
    @Operation(
        summary = "Obtener saludo personalizado",
        description = "Devuelve un mensaje de bienvenida utilizando el nombre enviado por parámetro."
    )
        @ApiResponse(responseCode = "200", description = "Muestra generada y devuelta correctamente")
        public String saludar(@RequestParam(defaultValue = "Estudiante") String nombre) {
            return "¡Hola, " + nombre + "! Spring Boot y Swagger están funcionando.";
        }
}
