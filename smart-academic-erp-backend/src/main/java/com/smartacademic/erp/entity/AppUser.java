package com.smartacademic.erp.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name="users", uniqueConstraints=@UniqueConstraint(columnNames="email"))
public class AppUser {
    @Id @Column(length=40) private String id;
    @Column(nullable=false,length=120) private String name;
    @Column(nullable=false,length=180,unique=true) private String email;
    @Column(nullable=false) private String password;
    @Column(nullable=false,length=20) private String role;
    private String department;
    private String course;
    private String semester;
    private String phone;
    private String designation;
    @Column(nullable=false) private boolean active=true;
    private LocalDateTime createdAt=LocalDateTime.now();

    public AppUser() {}
    public AppUser(String id,String name,String email,String password,String role,String department,String course,String semester,String phone,String designation) {
        this.id=id; this.name=name; this.email=email; this.password=password; this.role=role;
        this.department=department; this.course=course; this.semester=semester; this.phone=phone; this.designation=designation;
    }
    public String getId(){return id;} public void setId(String v){id=v;}
    public String getName(){return name;} public void setName(String v){name=v;}
    public String getEmail(){return email;} public void setEmail(String v){email=v;}
    public String getPassword(){return password;} public void setPassword(String v){password=v;}
    public String getRole(){return role;} public void setRole(String v){role=v;}
    public String getDepartment(){return department;} public void setDepartment(String v){department=v;}
    public String getCourse(){return course;} public void setCourse(String v){course=v;}
    public String getSemester(){return semester;} public void setSemester(String v){semester=v;}
    public String getPhone(){return phone;} public void setPhone(String v){phone=v;}
    public String getDesignation(){return designation;} public void setDesignation(String v){designation=v;}
    public boolean isActive(){return active;} public void setActive(boolean v){active=v;}
    public LocalDateTime getCreatedAt(){return createdAt;}
}
