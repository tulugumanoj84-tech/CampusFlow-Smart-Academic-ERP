package com.smartacademic.erp.controller;
import com.smartacademic.erp.service.ModuleService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.*;
@RestController
public class ModuleController {
 private final ModuleService service; public ModuleController(ModuleService s){service=s;}
 private String role(Authentication a){return a.getAuthorities().iterator().next().getAuthority().replace("ROLE_","");}
 @RequestMapping(value="/api/{role}/{module}",method=RequestMethod.GET)
 public List<Map<String,Object>> list(@PathVariable String role,@PathVariable String module,Authentication a,HttpServletRequest req){String r=role.toUpperCase();service.authorize(role(a),r,module,"GET");return service.list(r,module,a.getName());}
 @PostMapping("/api/{role}/{module}") public Map<String,Object> create(@PathVariable String role,@PathVariable String module,@RequestBody Map<String,Object> body,Authentication a){String r=role.toUpperCase();service.authorize(role(a),r,module,"POST");return service.save(r,module,body,a.getName());}
 @PutMapping("/api/{role}/{module}/{id}") public Map<String,Object> update(@PathVariable String role,@PathVariable String module,@PathVariable String id,@RequestBody Map<String,Object> body,Authentication a){String r=role.toUpperCase();service.authorize(role(a),r,module,"PUT");body.put("id",id);return service.save(r,module,body,a.getName());}
 @DeleteMapping("/api/{role}/{module}/{id}") public Map<String,Object> delete(@PathVariable String role,@PathVariable String module,@PathVariable String id,Authentication a){String r=role.toUpperCase();service.authorize(role(a),r,module,"DELETE");service.delete(r,module,id);return Map.of("message","Record deleted successfully");}
 @GetMapping("/api/{role}/dashboard") public Map<String,Object> dashboard(@PathVariable String role,Authentication a){String r=role.toUpperCase();service.authorize(role(a),r,"dashboard","GET");return service.dashboard(r,a.getName());}
}
