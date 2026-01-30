package aptech.tripmate.services;

public interface HotelReviewService {
    HotelReview createReview(HotelReviewRequestDTO dto, String userEmail);
    HotelReviewResponseSummaryDTO getReviewDTOsByHotel(Long hotelId);
    HotelReviewResponseDTO findByHotelIdAndUserEmail(Long hotelId, String userEmail);
}
