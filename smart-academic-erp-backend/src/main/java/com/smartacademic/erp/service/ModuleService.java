package com.smartacademic.erp.service;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.smartacademic.erp.entity.ModuleRecord;
import com.smartacademic.erp.repository.ModuleRecordRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import java.util.regex.Pattern;
@Service
public class ModuleService {
 private final ModuleRecordRepository repo; private final ObjectMapper mapper;
 private static final Map<String,Set<String>> ACCESS=Map.of(
  "STUDENT",Set.of("attendance","timetable","assignments","examinations","results","fees","library","study-materials","announcements"),
  "FACULTY",Set.of("my-classes","student-records","class-attendance","assignments","marks-entry","timetable","announcements","leave-requests","study-requests"),
  "ADMIN",Set.of("students","faculty","departments","courses","subjects","attendance","class-attendance","assignments","timetable","examinations","results","fees","library","study-materials","announcements","leave-requests","reports","settings"));
 private static final Set<String> STUDENT_WRITE=Set.of("assignments");
 private static final Set<String> FACULTY_WRITE=Set.of("assignments","class-attendance","marks-entry","announcements","leave-requests","study-materials","study-requests");
 public ModuleService(ModuleRecordRepository r,ObjectMapper m){repo=r;mapper=m;}
 public void authorize(String actorRole,String pathRole,String module,String method){
  String r=actorRole.toUpperCase(Locale.ROOT), target=pathRole.toUpperCase(Locale.ROOT);
  if(!r.equals(target)&&!r.equals("ADMIN"))throw new org.springframework.security.access.AccessDeniedException("You cannot access another role's API.");
  if(module.equals("dashboard")) { if(!ACCESS.containsKey(target)) throw new org.springframework.security.access.AccessDeniedException("Role is not available."); return; }
  if(!ACCESS.containsKey(target)||!ACCESS.get(target).contains(module))throw new org.springframework.security.access.AccessDeniedException("Module is not available for this role.");
  boolean write=!(method.equals("GET")||method.equals("HEAD"));
  if(write&&r.equals("STUDENT")&&!STUDENT_WRITE.contains(module))throw new org.springframework.security.access.AccessDeniedException("Students cannot modify this module.");
  if(write&&r.equals("FACULTY")&&!FACULTY_WRITE.contains(module))throw new org.springframework.security.access.AccessDeniedException("Faculty cannot modify this module.");
 }
 public List<Map<String,Object>> list(String role,String module,String email){
  var rows=repo.findByOwnerRoleAndModuleKeyOrderByCreatedAtDesc(role,module);
  List<Map<String,Object>> out=new ArrayList<>();for(ModuleRecord r:rows){try{out.add(mapper.readValue(r.getPayload(),new TypeReference<>(){}));}catch(Exception e){throw new IllegalStateException(e);}}
  return out;
 }
 @Transactional public Map<String,Object> save(String role,String module,Map<String,Object> body,String email){
  Object idObj=body.get("id");String id=idObj==null||idObj.toString().isBlank()?module.substring(0,Math.min(3,module.length())).toUpperCase()+"-"+UUID.randomUUID().toString().substring(0,8).toUpperCase():idObj.toString();
  body.put("id",id);
  try{
   ModuleRecord row=repo.findByOwnerRoleAndModuleKeyAndRecordId(role,module,id).orElseGet(()->new ModuleRecord(role,module,id,email,"{}"));
   row.setOwnerEmail(email);row.setPayload(mapper.writeValueAsString(body));repo.save(row);return body;
  }catch(Exception e){throw new IllegalArgumentException("Unable to save record: "+e.getMessage());}
 }
 @Transactional public void delete(String role,String module,String id){if(repo.findByOwnerRoleAndModuleKeyAndRecordId(role,module,id).isEmpty())throw new NoSuchElementException("Record not found");repo.deleteByOwnerRoleAndModuleKeyAndRecordId(role,module,id);}
 public Map<String,Object> dashboard(String role,String email){
  Map<String,Object> m=new LinkedHashMap<>();m.put("role",role);m.put("records",repo.findByOwnerRoleAndModuleKeyOrderByCreatedAtDesc(role,"students").size());m.put("message","Dashboard summary from stored ERP records");return m;
 }
}
