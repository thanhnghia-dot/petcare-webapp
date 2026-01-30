package aptech.tripmate.services;

import java.util.List;

public interface HotelReviewService {
    HotelReview createReview(HotelReviewRequestDTO dto, String userEmail);
    List<HotelReviewResponseSummaryDTO> getReviewDTOsByHotel(Long hotelId);
}
