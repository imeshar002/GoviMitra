package com.govimitra.govimitra.config;

import com.govimitra.govimitra.model.*;
import com.govimitra.govimitra.repository.*;
import com.govimitra.govimitra.service.PestComplaintService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired private FarmerRepository farmerRepository;
    @Autowired private BuyerRepository buyerRepository;
    @Autowired private CropListingRepository cropListingRepository;
    @Autowired private AgriOfficerRepository agriOfficerRepository;
    @Autowired private ForwardContractRepository forwardContractRepository;
    @Autowired private PestComplaintRepository pestComplaintRepository;
    @Autowired private RatingRepository ratingRepository;
    @Autowired private PasswordEncoder passwordEncoder;
    @Autowired private PestComplaintService pestComplaintService;

    @Override
    public void run(String... args) throws Exception {
        if (farmerRepository.count() < 8) {
            System.out.println("========== SEEDING EXTENSIVE GOVIMITRA DATASET (8+ ROWS PER TABLE) ==========");

            AgriOfficer officer1 = createOfficer("Prasanna Wijesinghe", "officer@govimitra.lk", "GND-DAM-04", "Dambulla Central", "AO-2024-0042");
            AgriOfficer officer2 = createOfficer("Anura Gunawardena", "anura.officer@govimitra.lk", "GND-ANU-01", "Anuradhapura Central", "AO-2024-0088");
            AgriOfficer officer3 = createOfficer("Manel Wickramasinghe", "manel.officer@govimitra.lk", "GND-POL-02", "Kaduruwela", "AO-2024-0105");
            AgriOfficer officer4 = createOfficer("Sanath Abeyrathne", "sanath.officer@govimitra.lk", "GND-NE-05", "Keppetipola", "AO-2024-0142");
            AgriOfficer officer5 = createOfficer("Duminda Pathirana", "duminda.officer@govimitra.lk", "GND-JAF-03", "Chavakachcheri", "AO-2024-0199");
            AgriOfficer officer6 = createOfficer("Priyantha Herath", "priyantha.officer@govimitra.lk", "GND-KUR-08", "Wariyapola", "AO-2024-0231");
            AgriOfficer officer7 = createOfficer("Mahesh Cooray", "mahesh.officer@govimitra.lk", "GND-BAD-01", "Welimada", "AO-2024-0284");
            AgriOfficer officer8 = createOfficer("Nimmi Senanayake", "nimmi.officer@govimitra.lk", "GND-KAN-04", "Peradeniya", "AO-2024-0312");

            Farmer farmer1 = createFarmer("Ajith Perera", "ajith@govimitra.lk", "Dambulla", "GND-DAM-04", 2.5, "0712345678", "Third generation paddy & onion farmer from Dambulla.");
            Farmer farmer2 = createFarmer("Nimal Siripala", "nimal@govimitra.lk", "Anuradhapura", "GND-ANU-01", 4.0, "0771122334", "Specialist in Samba paddy and dry zone pulses.");
            Farmer farmer3 = createFarmer("Kanthi Jayasinghe", "kanthi@govimitra.lk", "Nuwara Eliya", "GND-NE-05", 1.8, "0723344556", "Highland vegetable cultivator (Carrots, Leeks, Cabbage).");
            Farmer farmer4 = createFarmer("Sunethra Bandara", "sunethra@govimitra.lk", "Polonnaruwa", "GND-POL-02", 3.2, "0754455667", "Paddy granary farmer with tank irrigation.");
            Farmer farmer5 = createFarmer("Sarath Weerasinghe", "sarath@govimitra.lk", "Kurunegala", "GND-KUR-08", 5.0, "0785566778", "Coconut triangle intercropper (Pineapples & Chillies).");
            Farmer farmer6 = createFarmer("Kumara Fernando", "kumara@govimitra.lk", "Jaffna", "GND-JAF-03", 2.0, "0766677889", "Red onion and chili grower in North peninsula.");
            Farmer farmer7 = createFarmer("Ruwan Dissanayake", "ruwan@govimitra.lk", "Badulla", "GND-BAD-01", 1.5, "0707788990", "Uva terrace vegetable and tea producer.");
            Farmer farmer8 = createFarmer("Chaminda Silva", "chaminda@govimitra.lk", "Matale", "GND-MAT-02", 3.0, "0718899001", "Spice and green pepper farmer.");

            Buyer buyer1 = createBuyer("Keells Procurement", "procurement@keells.lk", "Keells PLC", "PV-2024-88213", "0112223344", "https://keells.lk", true, officer1.getId());
            Buyer buyer2 = createBuyer("Cargills Sourcing", "sourcing@cargills.lk", "Cargills Ceylon PLC", "PV-2024-11420", "0112445566", "https://cargills.lk", true, officer1.getId());
            Buyer buyer3 = createBuyer("Arpico Fresh Foods", "fresh@arpico.lk", "Arpico Supercentre", "PV-2024-33910", "0112667788", "https://arpico.lk", true, officer2.getId());
            Buyer buyer4 = createBuyer("Elephant House Agro", "agro@elephanthouse.lk", "Elephant House Beverages", "PV-2024-55123", "0112889900", "https://elephanthouse.lk", true, officer3.getId());
            Buyer buyer5 = createBuyer("Jayalath Produce", "contact@jayalath.lk", "Jayalath Wholesale Traders", "PV-2024-77441", "0372211445", "https://jayalath.lk", true, officer6.getId());
            Buyer buyer6 = createBuyer("Laugfs Supermarkets", "purchasing@laugfs.lk", "Laugfs Retail PLC", "PV-2024-99882", "0112991122", "https://laugfs.lk", false, null); 
            Buyer buyer7 = createBuyer("FreshLand Exports", "export@freshland.lk", "FreshLand Global Pvt Ltd", "PV-2024-66321", "0312233445", "https://freshland.lk", false, null); 
            Buyer buyer8 = createBuyer("Dambulla Wholesale Hub", "trade@dambullahub.lk", "Dambulla Trade Corporation", "PV-2024-44109", "0662288334", "https://dambullahub.lk", true, officer1.getId());

            CropListing c1 = createCrop("Samba Rice", 1200.0, 220.0, LocalDate.now().plusDays(25), "PRE_HARVEST", CropStatus.LISTED, farmer1, "Premium Samba paddy grown in Dambulla.");
            CropListing c2 = createCrop("Red Onions", 500.0, 180.0, LocalDate.now().plusDays(2), "PRE_HARVEST", CropStatus.LISTED, farmer1, "Dambulla red onions ready for express harvest.");
            CropListing c3 = createCrop("Bitter Gourd", 300.0, 95.0, LocalDate.now().minusDays(3), "POST_HARVEST", CropStatus.HARVESTED, farmer1, "Fresh bitter gourd picked 3 days ago.");
            CropListing c4 = createCrop("Nadu Rice", 2500.0, 195.0, LocalDate.now().plusDays(40), "PRE_HARVEST", CropStatus.CONTRACTED, farmer2, "Anuradhapura Nadu paddy contract allocation.");
            CropListing c5 = createCrop("Nuwara Eliya Carrots", 800.0, 240.0, LocalDate.now().plusDays(15), "PRE_HARVEST", CropStatus.CONTRACTED, farmer3, "Welimada highland crunchy carrots.");
            CropListing c6 = createCrop("Highland Leeks", 600.0, 210.0, LocalDate.now().minusDays(1), "POST_HARVEST", CropStatus.HARVESTED, farmer3, "Harvested leeks from Keppetipola farm.");
            CropListing c7 = createCrop("Keeri Samba Rice", 3000.0, 260.0, LocalDate.now().plusDays(35), "PRE_HARVEST", CropStatus.CONTRACTED, farmer4, "Polonnaruwa top grade Keeri Samba.");
            CropListing c8 = createCrop("Organic Chillies", 400.0, 450.0, LocalDate.now().plusDays(10), "PRE_HARVEST", CropStatus.LISTED, farmer5, "Kurunegala green chillies.");
            CropListing c9 = createCrop("Jaffna Red Onions", 1500.0, 210.0, LocalDate.now().plusDays(18), "PRE_HARVEST", CropStatus.LISTED, farmer6, "Traditional Jaffna sweet red onions.");
            CropListing c10 = createCrop("Badulla Potatoes", 1000.0, 230.0, LocalDate.now().plusDays(8), "PRE_HARVEST", CropStatus.LISTED, farmer7, "Welimada yellow potatoes.");
            CropListing c11 = createCrop("Green Beans", 450.0, 170.0, LocalDate.now().minusDays(2), "POST_HARVEST", CropStatus.HARVESTED, farmer8, "Picked Matale green beans.");
            CropListing c12 = createCrop("Pumpkins", 1200.0, 110.0, LocalDate.now().plusDays(30), "PRE_HARVEST", CropStatus.LISTED, farmer2, "Sweet yellow pumpkin harvest.");

            ForwardContract con1 = createContract(farmer1, buyer1, c1, 220.0, ContractStatus.PENDING, "DOC-2026-001");
            ForwardContract con2 = createContract(farmer2, buyer2, c4, 195.0, ContractStatus.SIGNED, "DOC-2026-002");
            ForwardContract con3 = createContract(farmer3, buyer3, c5, 235.0, ContractStatus.DELIVERED, "DOC-2026-003");
            ForwardContract con4 = createContract(farmer4, buyer1, c7, 260.0, ContractStatus.SIGNED, "DOC-2026-004");
            ForwardContract con5 = createContract(farmer5, buyer4, c8, 440.0, ContractStatus.PENDING, "DOC-2026-005");
            ForwardContract con6 = createContract(farmer6, buyer5, c9, 210.0, ContractStatus.SIGNED, "DOC-2026-006");
            ForwardContract con7 = createContract(farmer7, buyer2, c10, 225.0, ContractStatus.FORCE_MAJEURE, "DOC-2026-007");
            ForwardContract con8 = createContract(farmer8, buyer8, c11, 165.0, ContractStatus.DELIVERED, "DOC-2026-008");

            pestComplaintService.filePestComplaint(farmer1.getId(), "GND-DAM-04", "Fungal Leaf Blight", "Fungal brown spots on Samba paddy leaves in Dambulla south.");
            pestComplaintService.filePestComplaint(farmer1.getId(), "GND-DAM-04", "Aphid Infection", "Small green aphids spreading across onion nursery beds.");
            pestComplaintService.filePestComplaint(farmer8.getId(), "GND-DAM-04", "Caterpillar Infestation", "Armyworm caterpillars damaging young paddy stalks.");
            pestComplaintService.filePestComplaint(farmer1.getId(), "GND-DAM-04", "Stem Borer Outbreak", "Yellowing paddy shoots caused by stem borer larvae."); 

            pestComplaintService.filePestComplaint(farmer2.getId(), "GND-ANU-01", "Paddy Bug Attack", "Rice bug infestation on flowering paddy heads.");
            pestComplaintService.filePestComplaint(farmer3.getId(), "GND-NE-05", "Black Rot on Cabbage", "Bacterial black rot observed after rain in Keppetipola.");
            pestComplaintService.filePestComplaint(farmer6.getId(), "GND-JAF-03", "Thrips on Chillies", "Curled leaves on chili plants due to thrips.");
            pestComplaintService.filePestComplaint(farmer7.getId(), "GND-BAD-01", "Late Blight on Potato", "Fungal blight on potato leaves in Welimada.");

            createRating(con3, buyer3.getId(), farmer3.getId(), 5, "Excellent carrot quality! Freshly delivered on agreed date.");
            createRating(con8, buyer8.getId(), farmer8.getId(), 5, "Great beans, very crisp and well packaged by Chaminda.");
            createRating(con2, buyer2.getId(), farmer2.getId(), 4, "Good Nadu paddy, smooth transaction with Nimal.");
            createRating(con4, buyer1.getId(), farmer4.getId(), 5, "Keells procurement team is very satisfied with Sunethra's paddy.");
            createRating(con6, buyer5.getId(), farmer6.getId(), 4, "High quality Jaffna red onions, excellent forward contract partner.");
            createRating(con7, buyer2.getId(), farmer7.getId(), 3, "Force Majeure declared due to heavy floods, but insurance payout was processed efficiently.");
            createRating(con1, buyer1.getId(), farmer1.getId(), 5, "Reliable farmer in Dambulla.");
            createRating(con5, buyer4.getId(), farmer5.getId(), 4, "Prompt offer response and smooth communication.");

            System.out.println("\n================ GOVIMITRA EXTENSIVE DATA SEEDING COMPLETE ================");
            System.out.println("  Seeded: 8 Officers, 8 Farmers, 8 Buyers, 12 Crop Listings, 8 Contracts, 8 Pest Reports, 8 Ratings.");
            System.out.println("  Officer Login -> officer@govimitra.lk / officer123 (GN: GND-DAM-04)");
            System.out.println("  Farmer Login  -> ajith@govimitra.lk / secure123");
            System.out.println("  Buyer Login   -> procurement@keells.lk / buyer123");
            System.out.println("===========================================================================\n");
        }
    }

    private AgriOfficer createOfficer(String name, String email, String gnCode, String gnName, String badge) {
        AgriOfficer officer = new AgriOfficer();
        officer.setName(name);
        officer.setEmail(email);
        officer.setPassword(passwordEncoder.encode("officer123"));
        officer.setGnDivisionCode(gnCode);
        officer.setGnDivisionName(gnName);
        officer.setOfficerBadgeNumber(badge);
        officer.setRole("AGRI_OFFICER");
        return agriOfficerRepository.save(officer);
    }

    private Farmer createFarmer(String name, String email, String district, String gnCode, double acres, String phone, String bio) {
        Farmer farmer = new Farmer();
        farmer.setName(name);
        farmer.setEmail(email);
        farmer.setPassword(passwordEncoder.encode("secure123"));
        farmer.setDistrict(district);
        farmer.setGnDivisionCode(gnCode);
        farmer.setLandExtentAcre(acres);
        farmer.setPhone(phone);
        farmer.setBio(bio);
        farmer.setRole("FARMER");
        return farmerRepository.save(farmer);
    }

    private Buyer createBuyer(String contactName, String email, String orgName, String regNum, String phone, String website, boolean verified, Long officerId) {
        Buyer buyer = new Buyer();
        buyer.setName(contactName);
        buyer.setEmail(email);
        buyer.setPassword(passwordEncoder.encode("buyer123"));
        buyer.setOrganizationName(orgName);
        buyer.setCompanyRegNumber(regNum);
        buyer.setPhone(phone);
        buyer.setWebsite(website);
        buyer.setBio("Commercial produce procurement and retail distribution in Sri Lanka.");
        buyer.setVerified(verified);
        buyer.setVerifiedByOfficerId(officerId);
        buyer.setRole("BUYER");
        return buyerRepository.save(buyer);
    }

    private CropListing createCrop(String name, double yieldKg, double targetPrice, LocalDate harvestDate, String type, CropStatus status, Farmer farmer, String desc) {
        CropListing crop = new CropListing();
        crop.setCropName(name);
        crop.setExpectedYieldKg(yieldKg);
        crop.setTargetPricePerKg(targetPrice);
        crop.setHarvestDate(harvestDate);
        crop.setCropType(type);
        crop.setCropStatus(status);
        crop.setFarmer(farmer);
        crop.setDescription(desc);
        return cropListingRepository.save(crop);
    }

    private ForwardContract createContract(Farmer farmer, Buyer buyer, CropListing crop, double price, ContractStatus status, String docNum) {
        ForwardContract contract = new ForwardContract();
        contract.setFarmer(farmer);
        contract.setBuyer(buyer);
        contract.setCropListing(crop);
        contract.setAgreedPricePerKg(price);
        contract.setContractStatus(status);
        contract.setContractDocumentNumber(docNum);
        if (status == ContractStatus.SIGNED || status == ContractStatus.DELIVERED || status == ContractStatus.FORCE_MAJEURE) {
            contract.setSignedDate(LocalDate.now().minusDays(5));
            contract.setContractDocumentPath("/pdf/contract_" + docNum + ".pdf");
        }
        return forwardContractRepository.save(contract);
    }

    private void createRating(ForwardContract contract, Long reviewerId, Long revieweeId, int score, String comment) {
        Rating rating = new Rating();
        rating.setContract(contract);
        rating.setReviewerUserId(reviewerId);
        rating.setRevieweeUserId(revieweeId);
        rating.setScore(score);
        rating.setComment(comment);
        rating.setCreatedAt(LocalDateTime.now().minusDays(2));
        ratingRepository.save(rating);
    }
}