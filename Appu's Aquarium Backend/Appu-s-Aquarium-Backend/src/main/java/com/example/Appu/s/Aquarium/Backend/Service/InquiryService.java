package com.example.Appu.s.Aquarium.Backend.Service;

import com.example.Appu.s.Aquarium.Backend.Model.Inquiry;
import com.example.Appu.s.Aquarium.Backend.Repository.InquiryRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class InquiryService {

    @Autowired
    InquiryRepo inquiryRepoObj;

    public List<Inquiry> getInquiries() {
       return inquiryRepoObj.findAll();
    }

    public void postInquiry(String name, String email, long phone, String message) {

        Inquiry inquiry1 = new Inquiry(name,email,phone,message);

        inquiryRepoObj.save(inquiry1);
    }
}
