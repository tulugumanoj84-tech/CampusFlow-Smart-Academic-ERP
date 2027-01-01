package com.smartacademic.erp.entity;
import jakarta.persistence.*;
import java.time.LocalDateTime;
@Entity @Table(name="password_reset_tokens")
public class PasswordResetToken {
 @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
 @Column(nullable=false,unique=true,length=100) private String tokenHash;
 @Column(nullable=false,length=180) private String email;
 @Column(nullable=false) private LocalDateTime expiresAt;
 private boolean used=false;
 public PasswordResetToken(){}
 public PasswordResetToken(String hash,String email,LocalDateTime expiry){this.tokenHash=hash;this.email=email;this.expiresAt=expiry;}
 public String getTokenHash(){return tokenHash;} public String getEmail(){return email;} public LocalDateTime getExpiresAt(){return expiresAt;} public boolean isUsed(){return used;} public void setUsed(boolean v){used=v;}
}
