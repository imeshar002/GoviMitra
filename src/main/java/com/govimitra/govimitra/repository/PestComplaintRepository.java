package com.govimitra.govimitra.repository;

import com.govimitra.govimitra.model.PestComplaint;
import com.govimitra.govimitra.model.PestComplaintStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDateTime;
import java.util.List;

public interface PestComplaintRepository extends JpaRepository<PestComplaint, Long> {

    
    List<PestComplaint> findByGnDivisionCode(String gnDivisionCode);

    List<PestComplaint> findByGnDivisionCodeAndStatusAndReportedAtAfter(
            String gnDivisionCode,
            PestComplaintStatus status,
            LocalDateTime since
    );
}
