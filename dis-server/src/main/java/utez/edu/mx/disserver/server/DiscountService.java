package utez.edu.mx.disserver.server;

import org.springframework.stereotype.Service;

@Service
public class DiscountService {

    public double calcular(double money, double discount) {
        return money - (money * (discount / 100));
    }
}