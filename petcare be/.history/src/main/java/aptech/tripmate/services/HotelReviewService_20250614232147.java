package aptech.tripmate.services;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public interface HotelReviewService {
    HotelReview createReview(HotelReviewRequestDTO dto, String userEmail);
    HotelReviewResponseSummaryDTO getReviewDTOsByHotel(Long hotelId);
    HotelReviewResponseSummaryDTO getReviewDTOsByHotel(Long hotelId, String userEmail);
    List<HotelReviewStatsDTO> getHotelStats(Long hotelId, String period, LocalDateTime fromDate, LocalDateTime toDate);
}
