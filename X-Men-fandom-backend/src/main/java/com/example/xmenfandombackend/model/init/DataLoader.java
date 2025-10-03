package com.example.xmenfandombackend.model.init;

import com.example.xmenfandombackend.model.HeroCharacter;
import com.fasterxml.jackson.core.type.TypeReference;
import com.example.xmenfandombackend.repository.CharacterRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.InputStream;
import java.util.List;

@Component
public class DataLoader implements CommandLineRunner {
    private final CharacterRepository characterRepository;
    private final ObjectMapper objectMapper;

    public DataLoader(CharacterRepository characterRepository, ObjectMapper objectMapper) {
        this.characterRepository = characterRepository;
        this.objectMapper = objectMapper;
    }

    @Override
    public void run(String... args) throws Exception {
        if (characterRepository.count() == 0) {
            InputStream inputStream = new ClassPathResource("data/xmenCharacters.json")
                    .getInputStream();

            List<HeroCharacter> heroes = objectMapper.readValue(
                    inputStream,
                    new TypeReference<List<HeroCharacter>>() {}
            );

            characterRepository.saveAll(heroes);
            System.out.println("✅" + characterRepository.count() + " characters in H2 db");
        }

    }

}

