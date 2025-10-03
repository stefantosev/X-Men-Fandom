package com.example.xmenfandombackend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.util.List;

@Getter
@Entity
@AllArgsConstructor
@Data
@JsonIgnoreProperties(ignoreUnknown = true)
@Table(name = "hero_characters")
public class HeroCharacter {

    // Getters and setters
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String alias;
    private String location;
    private String image;

    @ElementCollection
    @CollectionTable(name = "hero_character_powers", joinColumns = @JoinColumn(name = "hero_id"))
    @Column(name = "power")
    private List<String> powers;

    // Default constructor required by Jackson
    public HeroCharacter() {}


    public Long getId() { return id; }
    public String getName() { return name; }
    public String getAlias() { return alias; }
    public String getLocation() { return location; }
    public String getImage() { return image; }
    public List<String> getPowers() { return powers; }

    //MORA NE RABOTI LOMBOK

    public void setId(Long id) { this.id = id; }

    public void setName(String name) { this.name = name; }

    public void setAlias(String alias) { this.alias = alias; }

    public void setLocation(String location) { this.location = location; }

    public void setImage(String image) { this.image = image; }

    public void setPowers(List<String> powers) { this.powers = powers; }


}
