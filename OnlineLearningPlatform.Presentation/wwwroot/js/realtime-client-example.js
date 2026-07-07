// ===============================================
// SignalR RealtimeHub Client Example
// ===============================================
// This file demonstrates how to use RealtimeHub for real-time features
// Hub URL: /realtimeHub

class RealtimeClient {
    constructor() {
        this.connection = null;
        this.isConnected = false;
    }

    // Initialize SignalR connection
    async connect() {
        this.connection = new signalR.HubConnectionBuilder()
            .withUrl("/realtimeHub")
            .withAutomaticReconnect([0, 2000, 5000, 10000, 30000])
            .configureLogging(signalR.LogLevel.Information)
            .build();

        // Setup event handlers
        this.setupEventHandlers();

        try {
            await this.connection.start();
            this.isConnected = true;
            console.log("✅ SignalR Connected to RealtimeHub");
            return true;
        } catch (err) {
            console.error("❌ SignalR Connection Error:", err);
            this.isConnected = false;
            return false;
        }
    }

    // Setup all event handlers for receiving data
    setupEventHandlers() {
        // Course Events
        this.connection.on("ReceiveAllCourses", (response) => {
            console.log("Received All Courses:", response);
        });

        this.connection.on("ReceiveCourseDetail", (response) => {
            console.log("Received Course Detail:", response);
        });

        this.connection.on("ReceiveAllCoursesForAdmin", (response) => {
            console.log("Received All Courses For Admin:", response);
        });

        this.connection.on("ReceiveCoursesByInstructor", (response) => {
            console.log("Received Courses By Instructor:", response);
        });

        this.connection.on("ReceiveEnrolledCourses", (response) => {
            console.log("Received Enrolled Courses:", response);
        });

        this.connection.on("ReceiveCoursesByStatus", (response) => {
            console.log("Received Courses By Status:", response);
        });

        this.connection.on("ReceiveFilteredCourses", (response) => {
            console.log("Received Filtered Courses:", response);
        });

        this.connection.on("ReceiveInstructorMetrics", (response) => {
            console.log("Received Instructor Metrics:", response);
        });

        this.connection.on("ReceivePendingCourses", (response) => {
            console.log("Received Pending Courses:", response);
        });

        // Module Events
        this.connection.on("ReceiveModulesByCourse", (response) => {
            console.log("Received Modules By Course:", response);
        });

        this.connection.on("ReceiveModuleDetail", (response) => {
            console.log("Received Module Detail:", response);
        });

        // Lesson Events
        this.connection.on("ReceiveLessonsByModule", (response) => {
            console.log("Received Lessons By Module:", response);
        });

        this.connection.on("ReceiveLessonDetail", (response) => {
            console.log("Received Lesson Detail:", response);
        });

        // Enrollment Events
        this.connection.on("ReceiveStudentEnrollments", (response) => {
            console.log("Received Student Enrollments:", response);
        });

        this.connection.on("ReceiveEnrollmentStatus", (isEnrolled) => {
            console.log("Received Enrollment Status:", isEnrolled);
        });

        this.connection.on("ReceiveUserEnrollmentStatus", (response) => {
            console.log("Received User Enrollment Status:", response);
        });

        // Progress Events
        this.connection.on("ReceiveLessonProgress", (response) => {
            console.log("Received Lesson Progress:", response);
        });

        this.connection.on("ReceiveLessonProgressByUser", (response) => {
            console.log("Received Lesson Progress By User:", response);
        });

        this.connection.on("ReceiveProgressUpdate", (response) => {
            console.log("Received Progress Update:", response);
        });

        this.connection.on("ReceiveLessonCompleted", (response) => {
            console.log("Received Lesson Completed:", response);
        });

        // Quiz Events
        this.connection.on("ReceiveQuizSubmission", (response) => {
            console.log("Received Quiz Submission:", response);
        });

        // Broadcast Events (from other users)
        this.connection.on("UserProgressUpdated", (data) => {
            console.log("🔔 Another user updated progress:", data);
        });

        this.connection.on("UserCompletedLesson", (lessonId) => {
            console.log("🔔 Another user completed lesson:", lessonId);
        });

        this.connection.on("CourseUpdated", (updateData) => {
            console.log("🔔 Course Updated:", updateData);
        });

        this.connection.on("NewEnrollment", (enrollmentData) => {
            console.log("🔔 New Enrollment:", enrollmentData);
        });

        this.connection.on("LessonProgressUpdated", (data) => {
            console.log("🔔 Lesson Progress Updated:", data);
        });

        // Connection Events
        this.connection.on("Connected", (connectionId) => {
            console.log("Connected with ID:", connectionId);
        });

        this.connection.on("UserDisconnected", (connectionId) => {
            console.log("User Disconnected:", connectionId);
        });

        this.connection.on("UserJoinedCourse", (connectionId) => {
            console.log("User Joined Course:", connectionId);
        });

        this.connection.on("UserLeftCourse", (connectionId) => {
            console.log("User Left Course:", connectionId);
        });

        // Reconnection handlers
        this.connection.onreconnecting((error) => {
            console.warn("🔄 Reconnecting...", error);
            this.isConnected = false;
        });

        this.connection.onreconnected((connectionId) => {
            console.log("✅ Reconnected with ID:", connectionId);
            this.isConnected = true;
        });

        this.connection.onclose((error) => {
            console.error("❌ Connection Closed:", error);
            this.isConnected = false;
        });
    }

    // ===============================================
    // COURSE METHODS
    // ===============================================

    async getAllCourses() {
        try {
            return await this.connection.invoke("GetAllCourse");
        } catch (err) {
            console.error("Error getting all courses:", err);
            throw err;
        }
    }

    async getCourseDetail(courseId) {
        try {
            return await this.connection.invoke("GetCourseDetail", courseId);
        } catch (err) {
            console.error("Error getting course detail:", err);
            throw err;
        }
    }

    async getAllCourseForAdmin(status) {
        try {
            return await this.connection.invoke("GetAllCourseForAdmin", status);
        } catch (err) {
            console.error("Error getting courses for admin:", err);
            throw err;
        }
    }

    async getCoursesByInstructor() {
        try {
            return await this.connection.invoke("GetCoursesByInstructor");
        } catch (err) {
            console.error("Error getting courses by instructor:", err);
            throw err;
        }
    }

    async getEnrolledCoursesForStudent() {
        try {
            return await this.connection.invoke("GetEnrolledCoursesForStudent");
        } catch (err) {
            console.error("Error getting enrolled courses:", err);
            throw err;
        }
    }

    async getCoursesByStatus(status) {
        try {
            return await this.connection.invoke("GetCoursesByStatus", status);
        } catch (err) {
            console.error("Error getting courses by status:", err);
            throw err;
        }
    }

    async getCourseDetailForStudent(courseId) {
        try {
            return await this.connection.invoke("GetCourseDetailForStudent", courseId);
        } catch (err) {
            console.error("Error getting course detail for student:", err);
            throw err;
        }
    }

    async getCourseForLearning(courseId) {
        try {
            return await this.connection.invoke("GetCourseForLearning", courseId);
        } catch (err) {
            console.error("Error getting course for learning:", err);
            throw err;
        }
    }

    async getFilteredCourses(filterRequest) {
        try {
            return await this.connection.invoke("GetFilteredCourses", filterRequest);
        } catch (err) {
            console.error("Error getting filtered courses:", err);
            throw err;
        }
    }

    async getInstructorMetrics() {
        try {
            return await this.connection.invoke("GetInstructorMetrics");
        } catch (err) {
            console.error("Error getting instructor metrics:", err);
            throw err;
        }
    }

    async getPendingCoursesForAdmin() {
        try {
            return await this.connection.invoke("GetPendingCoursesForAdmin");
        } catch (err) {
            console.error("Error getting pending courses:", err);
            throw err;
        }
    }

    // ===============================================
    // MODULE METHODS
    // ===============================================

    async getModulesByCourse(courseId) {
        try {
            return await this.connection.invoke("GetModulesByCourse", courseId);
        } catch (err) {
            console.error("Error getting modules by course:", err);
            throw err;
        }
    }

    async getModuleDetail(moduleId) {
        try {
            return await this.connection.invoke("GetModuleDetail", moduleId);
        } catch (err) {
            console.error("Error getting module detail:", err);
            throw err;
        }
    }

    // ===============================================
    // LESSON METHODS
    // ===============================================

    async getLessonsByModule(moduleId) {
        try {
            return await this.connection.invoke("GetLessonsByModule", moduleId);
        } catch (err) {
            console.error("Error getting lessons by module:", err);
            throw err;
        }
    }

    async getLessonDetail(lessonId) {
        try {
            return await this.connection.invoke("GetLessonDetail", lessonId);
        } catch (err) {
            console.error("Error getting lesson detail:", err);
            throw err;
        }
    }

    // ===============================================
    // ENROLLMENT METHODS
    // ===============================================

    async getStudentEnrollments() {
        try {
            return await this.connection.invoke("GetStudentEnrollments");
        } catch (err) {
            console.error("Error getting student enrollments:", err);
            throw err;
        }
    }

    async checkEnrollment(courseId) {
        try {
            return await this.connection.invoke("CheckEnrollment", courseId);
        } catch (err) {
            console.error("Error checking enrollment:", err);
            throw err;
        }
    }

    async checkUserEnrollment(userId, courseId) {
        try {
            return await this.connection.invoke("CheckUserEnrollment", userId, courseId);
        } catch (err) {
            console.error("Error checking user enrollment:", err);
            throw err;
        }
    }

    // ===============================================
    // PROGRESS METHODS
    // ===============================================

    async getLessonProgress(lessonId) {
        try {
            return await this.connection.invoke("GetLessonProgress", lessonId);
        } catch (err) {
            console.error("Error getting lesson progress:", err);
            throw err;
        }
    }

    async getLessonProgressByUser(userId) {
        try {
            return await this.connection.invoke("GetLessonProgressByUser", userId);
        } catch (err) {
            console.error("Error getting lesson progress by user:", err);
            throw err;
        }
    }

    async updateProgress(progressRequest) {
        try {
            // progressRequest: { LessonId, LastWatchedSecond, CompletionPercent }
            return await this.connection.invoke("UpdateProgress", progressRequest);
        } catch (err) {
            console.error("Error updating progress:", err);
            throw err;
        }
    }

    async markLessonCompleted(lessonId) {
        try {
            return await this.connection.invoke("MarkLessonCompleted", lessonId);
        } catch (err) {
            console.error("Error marking lesson completed:", err);
            throw err;
        }
    }

    // ===============================================
    // QUIZ METHODS
    // ===============================================

    async submitQuiz(quizRequest) {
        try {
            return await this.connection.invoke("SubmitQuiz", quizRequest);
        } catch (err) {
            console.error("Error submitting quiz:", err);
            throw err;
        }
    }

    // ===============================================
    // GROUP MANAGEMENT
    // ===============================================

    async joinCourseGroup(courseId) {
        try {
            await this.connection.invoke("JoinCourseGroup", courseId.toString());
            console.log("Joined course group:", courseId);
        } catch (err) {
            console.error("Error joining course group:", err);
            throw err;
        }
    }

    async leaveCourseGroup(courseId) {
        try {
            await this.connection.invoke("LeaveCourseGroup", courseId.toString());
            console.log("Left course group:", courseId);
        } catch (err) {
            console.error("Error leaving course group:", err);
            throw err;
        }
    }

    async notifyCourseUpdate(courseId, updateData) {
        try {
            await this.connection.invoke("NotifyCourseUpdate", courseId, updateData);
        } catch (err) {
            console.error("Error notifying course update:", err);
            throw err;
        }
    }

    async notifyNewEnrollment(courseId, enrollmentData) {
        try {
            await this.connection.invoke("NotifyNewEnrollment", courseId, enrollmentData);
        } catch (err) {
            console.error("Error notifying new enrollment:", err);
            throw err;
        }
    }

    async notifyLessonProgressUpdate(lessonId, progressData) {
        try {
            await this.connection.invoke("NotifyLessonProgressUpdate", lessonId, progressData);
        } catch (err) {
            console.error("Error notifying lesson progress update:", err);
            throw err;
        }
    }

    // Disconnect
    async disconnect() {
        if (this.connection) {
            await this.connection.stop();
            this.isConnected = false;
            console.log("SignalR Disconnected");
        }
    }
}

// ===============================================
// USAGE EXAMPLES
// ===============================================

/*
// 1. Initialize client
const realtimeClient = new RealtimeClient();

// 2. Connect to hub
await realtimeClient.connect();

// 3. Get all courses
const coursesResponse = await realtimeClient.getAllCourses();
console.log(coursesResponse);

// 4. Get course detail
const courseDetail = await realtimeClient.getCourseDetail("course-guid-here");

// 5. Get courses for admin with filter
const adminCourses = await realtimeClient.getAllCourseForAdmin(1); // 1 = Pending

// 6. Join a course group for real-time updates
await realtimeClient.joinCourseGroup("course-guid-here");

// 7. Update lesson progress
await realtimeClient.updateProgress({
    LessonId: "lesson-guid-here",
    LastWatchedSecond: 300,
    CompletionPercent: 50
});

// 8. Mark lesson as completed
await realtimeClient.markLessonCompleted("lesson-guid-here");

// 9. Submit quiz
await realtimeClient.submitQuiz({
    GradedItemId: "quiz-guid-here",
    Answers: [
        { QuestionId: "q1-guid", SelectedAnswerId: "a1-guid" },
        { QuestionId: "q2-guid", SelectedAnswerId: "a2-guid" }
    ]
});

// 10. Check enrollment
const isEnrolled = await realtimeClient.checkEnrollment("course-guid-here");

// 11. Get filtered courses
await realtimeClient.getFilteredCourses({
    Language: "English",
    CategoryId: "category-guid",
    MinPrice: 0,
    MaxPrice: 1000000,
    SearchKeyword: "programming"
});

// 12. Disconnect when done
await realtimeClient.disconnect();
*/

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = RealtimeClient;
}
