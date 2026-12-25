package com.actividad.api_swagger;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;

import org.springframework.web.bind.annotation.RequestParam;


@RestController
@RequestMapping("/api/materias")
@Tag(name="Materias", description="Endpoimt que te devolverá una lista de materias elegidas aleatoriamente.  ")
public class MateriasController {
    private static final List<String> ELEMENTOS = List.of("Java", "Spring Boot", "Swagger", "Maven", "Tomcat", "REST");


    @GetMapping("/muestra")
    @Operation(
        summary="Obtener una muestra aleatoria",
        description="Devuelve un array de elementos elegidos al azar sin repetir"
    )
    @ApiResponses(value={
        @ApiResponse(responseCode = "200", description = "Operación devuelta con exito"),
        @ApiResponse(responseCode = "400", description = "Parametro de operación inválido")
    })
    public List<String> getMuestra(@RequestParam(defaultValue = "3") int cantidadDeMaterias) {
        
        List<String> copia = new ArrayList<>(ELEMENTOS);
        Collections.shuffle(copia);
        int limite = Math.max(0,Math.min(cantidadDeMaterias, copia.size()));
        
        
        return copia.subList(0, limite);
    }
    
}
