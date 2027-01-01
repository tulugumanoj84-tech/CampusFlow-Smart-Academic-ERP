package com.smartacademic.erp.controller;
import com.smartacademic.erp.entity.AppUser;
import com.smartacademic.erp.repository.UserRepository;
import com.smartacademic.erp.service.AuthService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
@RestController @RequestMapping("/api/profile")
public class ProfileController {
 private final UserRepository users; private final AuthService auth;
 public ProfileController(UserRepository u,AuthService a){users=u;auth=a;}
 @GetMapping public Map<String,Object> me(Authentication a){return auth.toUser(users.findByEmailIgnoreCase(a.getName()).orElseThrow());}
 @PutMapping public Map<String,Object> update(@RequestBody Map<String,String> body,Authentication a){
  AppUser u=users.findByEmailIgnoreCase(a.getName()).orElseThrow();
  if(body.containsKey("name"))u.setName(body.get("name"));if(body.containsKey("phone"))u.setPhone(body.get("phone"));
  if(body.containsKey("department")&&"ADMIN".equals(u.getRole()))u.setDepartment(body.get("department"));
  if(body.containsKey("course")&&"STUDENT".equals(u.getRole()))u.setCourse(body.get("course"));
  if(body.containsKey("semester")&&"STUDENT".equals(u.getRole()))u.setSemester(body.get("semester"));
  users.save(u);return auth.toUser(u);
 }
}
