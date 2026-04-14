const API_URL = 'http://localhost:3000/api';

export const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
  const response = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Error');
  return data;
};

export const authService = {
  register: (data) => apiCall('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (email, password) => apiCall('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  getProfile: () => apiCall('/auth/profile'),
  updateProfile: (data) => apiCall('/auth/profile', { method: 'PUT', body: JSON.stringify(data) }),
  getAllUsers: () => apiCall('/auth/users'),
};

export const courseService = {
  getAllCourses: () => apiCall('/courses'),
  getCourseById: (id) => apiCall(`/courses/${id}`),
  createCourse: (data) => apiCall('/courses', { method: 'POST', body: JSON.stringify(data) }),
  updateCourse: (id, data) => apiCall(`/courses/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteCourse: (id) => apiCall(`/courses/${id}`, { method: 'DELETE' }),
  assignFaculty: (courseId, facultyId) => apiCall(`/courses/${courseId}/assign-faculty`, { method: 'POST', body: JSON.stringify({ facultyId }) }),
  getMyCourses: () => apiCall('/courses/my-courses'),
};

export const enrollmentService = {
  enrollCourse: (courseId) => apiCall('/enrollments/enroll', { method: 'POST', body: JSON.stringify({ courseId }) }),
  dropCourse: (enrollmentId) => apiCall(`/enrollments/drop/${enrollmentId}`, { method: 'DELETE' }),
  getMyEnrollments: () => apiCall('/enrollments/my-enrollments'),
  getCourseEnrollments: (courseId) => apiCall(`/enrollments/course/${courseId}`),
};

export const resultService = {
  getStudentResults: () => apiCall('/results/my-results'),
  getCourseResults: (courseId) => apiCall(`/results/course/${courseId}`),
  addResult: (data) => apiCall('/results', { method: 'POST', body: JSON.stringify(data) }),
  updateResult: (id, data) => apiCall(`/results/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
};