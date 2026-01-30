package aptech.tripmate.services;

import java.util.List;

public interface HotelReviewService {
    HotelReview createReview(HotelReviewRequestDTO dto, String userEmail);
    HotelReviewResponseSummaryDTO getReviewDTOsByHotel(Long hotelId);
    List<HotelReview> getMyReviewsByHotel(Long hotelId, String userEmail);
}
