package com.example.xmenfandombackend.service.impl;

import com.example.xmenfandombackend.model.HeroCharacter;
import com.example.xmenfandombackend.repository.CharacterRepository;
import com.example.xmenfandombackend.service.HeroCharactersService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class HeroCharacterServiceImpl implements HeroCharactersService {

    final CharacterRepository characterRepository;

    public HeroCharacterServiceImpl(CharacterRepository characterRepository) {
        this.characterRepository = characterRepository;
    }

    @Override
    public List<HeroCharacter> listHeroCharacters() {
        return characterRepository.findAll();
    }
}
