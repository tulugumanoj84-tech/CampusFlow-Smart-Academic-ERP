package com.smartacademic.erp.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name="module_records", uniqueConstraints=@UniqueConstraint(columnNames={"owner_role","module_key","record_id"}), indexes={
 @Index(name="idx_module_role",columnList="owner_role,module_key"), @Index(name="idx_record_owner",columnList="owner_email")})
public class ModuleRecord {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(name="owner_role",nullable=false,length=20) private String ownerRole;
    @Column(name="module_key",nullable=false,length=60) private String moduleKey;
    @Column(name="record_id",nullable=false,length=80) private String recordId;
    @Column(name="owner_email",length=180) private String ownerEmail;
    @Lob @Column(nullable=false,columnDefinition="LONGTEXT") private String payload;
    private LocalDateTime createdAt=LocalDateTime.now();
    private LocalDateTime updatedAt=LocalDateTime.now();
    public ModuleRecord(){}
    public ModuleRecord(String role,String module,String recordId,String ownerEmail,String payload){this.ownerRole=role;this.moduleKey=module;this.recordId=recordId;this.ownerEmail=ownerEmail;this.payload=payload;}
    @PreUpdate public void touch(){updatedAt=LocalDateTime.now();}
    public Long getId(){return id;} public String getOwnerRole(){return ownerRole;} public String getModuleKey(){return moduleKey;}
    public String getRecordId(){return recordId;} public void setRecordId(String v){recordId=v;}
    public String getOwnerEmail(){return ownerEmail;} public void setOwnerEmail(String v){ownerEmail=v;}
    public String getPayload(){return payload;} public void setPayload(String v){payload=v;}
}
