package utez.edu.mx.disserver.utils;

import lombok.Data;
import org.springframework.http.HttpStatus;

@Data
public class APIResponse {
    private String message;
    private Object data;
    private HttpStatus status;

    public APIResponse(String message, Object data, HttpStatus status) {
        this.message = message;
        this.data = data;
        this.status = status;
    }
}
