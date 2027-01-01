package com.smartacademic.erp.repository;
import com.smartacademic.erp.entity.ModuleRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.*;
public interface ModuleRecordRepository extends JpaRepository<ModuleRecord,Long>{
 List<ModuleRecord> findByOwnerRoleAndModuleKeyOrderByCreatedAtDesc(String role,String module);
 List<ModuleRecord> findByOwnerRoleAndModuleKeyAndOwnerEmailIgnoreCaseOrderByCreatedAtDesc(String role,String module,String email);
 Optional<ModuleRecord> findByOwnerRoleAndModuleKeyAndRecordId(String role,String module,String recordId);
 void deleteByOwnerRoleAndModuleKeyAndRecordId(String role,String module,String recordId);
}
