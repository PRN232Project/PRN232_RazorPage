using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using OnlineLearningPlatform.BusinessObject.IServices;
using OnlineLearningPlatform.BusinessObject.Responses;

namespace OnlineLearningPlatform.Presentation.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme, Roles = "Student")]
    public class StudentController : ControllerBase
    {
        private readonly IEnrollmentService _enrollmentService;
        private readonly ICourseService _courseService;
        private readonly IUserLessonProgressService _progressService;
        private readonly ICertificateService _certificateService;
        private readonly IMessageService _messageService;
        private readonly IClaimService _claimService;

        public StudentController(
            IEnrollmentService enrollmentService,
            ICourseService courseService,
            IUserLessonProgressService progressService,
            ICertificateService certificateService,
            IMessageService messageService,
            IClaimService claimService)
        {
            _enrollmentService = enrollmentService;
            _courseService = courseService;
            _progressService = progressService;
            _certificateService = certificateService;
            _messageService = messageService;
            _claimService = claimService;
        }

        [HttpGet("courses")]
        public async Task<IActionResult> GetMyCourses()
        {
            var response = await _enrollmentService.GetStudentEnrollmentsAsync();
            return FromApiResponse(response);
        }

        [HttpGet("courses/{courseId:guid}/enrollment")]
        public async Task<IActionResult> CheckEnrollment(Guid courseId)
        {
            var claim = _claimService.GetUserClaim();
            var response = await _enrollmentService.CheckUserEnrollmentAsync(claim.UserId, courseId);
            return FromApiResponse(response);
        }

        [HttpPost("courses/{courseId:guid}/enroll")]
        public async Task<IActionResult> EnrollCourse(Guid courseId)
        {
            var response = await _enrollmentService.EnrollStudentDirectlyAsync(courseId);
            return FromApiResponse(response);
        }

        [HttpGet("courses/{courseId:guid}/learning")]
        public async Task<IActionResult> GetLearningDetail(Guid courseId)
        {
            var response = await _courseService.GetCourseDetailForStudentAsync(courseId);
            return FromApiResponse(response);
        }

        [HttpGet("courses/{courseId:guid}/syllabus")]
        public async Task<IActionResult> GetLearningSyllabus(Guid courseId)
        {
            var response = await _courseService.GetCourseForLearningAsync(courseId);
            return FromApiResponse(response);
        }

        [HttpPost("lessons/{lessonId:guid}/complete")]
        public async Task<IActionResult> MarkLessonCompleted(Guid lessonId)
        {
            var response = await _progressService.MarkLessonCompletedAsync(lessonId);
            return FromApiResponse(response);
        }

        [HttpGet("certificates")]
        public async Task<IActionResult> GetMyCertificates()
        {
            var claim = _claimService.GetUserClaim();
            var response = await _certificateService.GetMyCertificatesAsync(claim.UserId);
            return FromApiResponse(response);
        }

        [HttpGet("messages/contacts")]
        public async Task<IActionResult> GetChatContacts()
        {
            var claim = _claimService.GetUserClaim();
            var response = await _messageService.GetChatContactsAsync(claim.UserId);
            return FromApiResponse(response);
        }

        [HttpGet("messages/{partnerId:guid}")]
        public async Task<IActionResult> GetConversation(Guid partnerId)
        {
            var claim = _claimService.GetUserClaim();
            var response = await _messageService.GetConversationAsync(claim.UserId, partnerId);
            return FromApiResponse(response);
        }

        [HttpPost("messages/{partnerId:guid}")]
        public async Task<IActionResult> SendMessage(Guid partnerId, [FromBody] SendMessageRequest request)
        {
            var claim = _claimService.GetUserClaim();
            var response = await _messageService.SendMessageAsync(claim.UserId, partnerId, request.Content);
            return FromApiResponse(response);
        }

        [HttpPut("messages/read/{senderId:guid}")]
        public async Task<IActionResult> MarkMessagesAsRead(Guid senderId)
        {
            var claim = _claimService.GetUserClaim();
            var response = await _messageService.MarkMessagesAsReadAsync(claim.UserId, senderId);
            return FromApiResponse(response);
        }

        private ObjectResult FromApiResponse(ApiResponse response)
        {
            return StatusCode((int)response.StatusCode, response);
        }

        public sealed class SendMessageRequest
        {
            public string Content { get; set; } = string.Empty;
        }
    }
}
