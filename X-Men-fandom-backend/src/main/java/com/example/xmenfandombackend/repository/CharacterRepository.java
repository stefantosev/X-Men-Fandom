package com.example.xmenfandombackend.repository;

import com.example.xmenfandombackend.model.HeroCharacter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CharacterRepository extends JpaRepository<HeroCharacter, Long> {

}
