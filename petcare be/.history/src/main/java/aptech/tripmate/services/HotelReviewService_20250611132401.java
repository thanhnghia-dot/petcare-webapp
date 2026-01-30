package aptech.tripmate.services;

import java.util.List;

public interface HotelReviewService {
    HotelReview createReview(HotelReviewRequestDTO dto, String userEmail);
    List<HotelReviewResponseDTO> getReviewDTOsByHotel(Long hotelId);
}
