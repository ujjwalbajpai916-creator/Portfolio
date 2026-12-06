package com.ujjwal.portfolio.entity;

/**
 * Domain model representing a technical skill.
 */
public class Skill {

    private String name;
    private String category;
    private String iconClass;
    private int proficiency; // 0 - 100
    private String levelTag;

    public Skill() {
    }

    public Skill(String name, String category, String iconClass, int proficiency, String levelTag) {
        this.name = name;
        this.category = category;
        this.iconClass = iconClass;
        this.proficiency = proficiency;
        this.levelTag = levelTag;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getIconClass() {
        return iconClass;
    }

    public void setIconClass(String iconClass) {
        this.iconClass = iconClass;
    }

    public int getProficiency() {
        return proficiency;
    }

    public void setProficiency(int proficiency) {
        this.proficiency = proficiency;
    }

    public String getLevelTag() {
        return levelTag;
    }

    public void setLevelTag(String levelTag) {
        this.levelTag = levelTag;
    }
}
