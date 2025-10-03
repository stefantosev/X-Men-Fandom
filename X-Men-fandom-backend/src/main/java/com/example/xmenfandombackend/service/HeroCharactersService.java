package com.example.xmenfandombackend.service;

import com.example.xmenfandombackend.model.HeroCharacter;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public interface HeroCharactersService {
    List<HeroCharacter> listHeroCharacters();

}
