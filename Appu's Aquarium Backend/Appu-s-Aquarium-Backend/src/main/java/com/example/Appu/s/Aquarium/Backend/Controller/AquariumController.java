package com.example.Appu.s.Aquarium.Backend.Controller;

import com.example.Appu.s.Aquarium.Backend.Model.Inquiry;
import com.example.Appu.s.Aquarium.Backend.Service.InquiryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173/")
public class AquariumController {

    @Autowired
    InquiryService inquiryServiceObj;

    @GetMapping("/aquarium/inquiries")
    public List<Inquiry> getInquiries(){
      return  inquiryServiceObj.getInquiries();
    }

    @PostMapping("aquarium/contact")
    public void postInquiry(@RequestParam String name,
                            @RequestParam String email,
                            @RequestParam long phone,
                            @RequestParam String message){
        inquiryServiceObj.postInquiry(name,email,phone,message);
    }



}
