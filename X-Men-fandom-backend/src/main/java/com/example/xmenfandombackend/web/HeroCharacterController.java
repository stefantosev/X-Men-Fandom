package com.example.xmenfandombackend.web;


import com.example.xmenfandombackend.model.HeroCharacter;
import com.example.xmenfandombackend.service.HeroCharactersService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/heroes")
@CrossOrigin(origins = "http://localhost:5173")   //React endpoint
public class HeroCharacterController {

    private final HeroCharactersService heroCharactersService;

    public HeroCharacterController(HeroCharactersService heroCharactersService) {
        this.heroCharactersService = heroCharactersService;
    }

    @GetMapping
    public List<HeroCharacter> getAllHeroCharacters(){
        return heroCharactersService.listHeroCharacters();
    }
}
