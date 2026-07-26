package com.govimitra.govimitra.service;

import com.govimitra.govimitra.exception.ResourceNotFoundException;
import com.govimitra.govimitra.model.*;
import com.govimitra.govimitra.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class PestComplaintService {

    
    private static final int COMPLAINT_THRESHOLD = 3;
    private static final int LOOKBACK_DAYS = 7;

    @Autowired private PestComplaintRepository pestComplaintRepository;
    @Autowired private AgriOfficerRepository agriOfficerRepository;
    @Autowired private FarmerRepository farmerRepository;
    @Autowired private NotificationService notificationService;

    public PestComplaint filePestComplaint(Long farmerId, String gnDivisionCode,
                                           String pestType, String description) {
        Farmer farmer = farmerRepository.findById(farmerId)
                .orElseThrow(() -> new ResourceNotFoundException("Farmer not found: " + farmerId));

        PestComplaint complaint = new PestComplaint();
        complaint.setFarmer(farmer);
        complaint.setGnDivisionCode(gnDivisionCode);
        complaint.setPestType(pestType);
        complaint.setDescription(description);
        complaint.setReportedAt(LocalDateTime.now());
        complaint.setStatus(PestComplaintStatus.OPEN);

        PestComplaint saved = pestComplaintRepository.save(complaint);

        
        
        
        checkAndNotifyOfficer(gnDivisionCode);

        return saved;
    }

    
    
    private void checkAndNotifyOfficer(String gnDivisionCode) {
        LocalDateTime since = LocalDateTime.now().minusDays(LOOKBACK_DAYS);
        List<PestComplaint> recentComplaints = pestComplaintRepository
                .findByGnDivisionCodeAndStatusAndReportedAtAfter(
                        gnDivisionCode, PestComplaintStatus.OPEN, since);

        if (recentComplaints.size() > COMPLAINT_THRESHOLD) {
            
            agriOfficerRepository.findByGnDivisionCode(gnDivisionCode).ifPresent(officer -> {
                String message = "PEST ALERT: " + recentComplaints.size()
                        + " pest complaints filed in GN Division " + gnDivisionCode
                        + " within the last " + LOOKBACK_DAYS + " days. "
                        + "Latest report: " + recentComplaints.get(recentComplaints.size() - 1).getPestType()
                        + ". Immediate field inspection recommended.";

                notificationService.createNotification(officer.getId(), message, "PEST_ALERT");

                
                recentComplaints.forEach(c -> c.setStatus(PestComplaintStatus.NOTIFIED));
                pestComplaintRepository.saveAll(recentComplaints);
            });
        }
    }

    public List<PestComplaint> getComplaintsForDivision(String gnDivisionCode) {
        return pestComplaintRepository.findByGnDivisionCode(gnDivisionCode);
    }

    public PestComplaint resolveComplaint(Long complaintId) {
        PestComplaint complaint = pestComplaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResourceNotFoundException("Complaint not found: " + complaintId));
        complaint.setStatus(PestComplaintStatus.RESOLVED);
        return pestComplaintRepository.save(complaint);
    }
}
