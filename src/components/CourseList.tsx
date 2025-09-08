'use client'

import { motion } from 'framer-motion'
import { Clock, Users, Star, ExternalLink } from 'lucide-react'

// 임시 교육과정 데이터
const courses = [
    {
        id: 1,
        title: '3D 모델링 기초 과정',
        description: '한캐드를 활용한 3D 모델링의 기초부터 실전까지 학습합니다.',
        instructor: '김',
        duration: '2주',
        level: '초급',
        students: 15,
        rating: 4.8,
        price: '원',
        image: '/api/placeholder/400/300',
        skills: ['Blender', '3D Modeling', 'Texturing', 'Animation'],
        schedule: '매주 화, 목 19:00-21:00'
    },
    {
        id: 2,
        title: '블록코딩 기초 과정',
        description: '한캐드를 활용한 블록코딩의 기초부터 실전까지 학습합니다.',
        instructor: '박',
        duration: '2주',
        level: '중급',
        students: 12,
        rating: 4.9,
        price: '원',
        image: '/api/placeholder/400/300',
        skills: ['한캐드', '엠블럭', '블록코딩', '실습'],
        schedule: '매주 월, 수, 금 19:00-21:00'
    },
    {
        id: 5,
        title: '모바일 앱 개발 과정(초급)',
        description: 'Flutter를 활용한 크로스 플랫폼 모바일 앱 개발을 학습합니다.',
        instructor: '최',
        duration: '2주',
        level: '초급',
        students: 14,
        rating: 4.8,
        price: '원',
        image: '/api/placeholder/400/300',
        skills: ['앱인벤터', '스크래치'],
        schedule: '매주 월, 수 19:00-21:00'
    },    
    {
        id: 5,
        title: '모바일 앱 개발 과정(중급)',
        description: 'Flutter를 활용한 크로스 플랫폼 모바일 앱 개발을 학습합니다.',
        instructor: '최',
        duration: '10주',
        level: '중급',
        students: 14,
        rating: 4.8,
        price: '원',
        image: '/api/placeholder/400/300',
        skills: ['Flutter', 'Dart', 'Firebase', 'API Integration'],
        schedule: '매주 월, 수 19:00-21:00'
    },    
    {
        id: 3,
        title: 'UI/UX 디자인 과정',
        description: '사용자 중심의 인터페이스와 경험 디자인을 학습합니다.',
        instructor: '이',
        duration: '2주',
        level: '초급',
        students: 18,
        rating: 4.7,
        price: '원',
        image: '/api/placeholder/400/300',
        skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
        schedule: '매주 토 14:00-17:00'
    },
    {
        id: 4,
        title: '데이터 분석 및 시각화',
        description: 'Python을 활용한 데이터 분석과 시각화 기법을 학습합니다.',
        instructor: '정',
        duration: '10주',
        level: '중급',
        students: 10,
        rating: 4.9,
        price: '원',
        image: '/api/placeholder/400/300',
        skills: ['Python', 'Pandas', 'Matplotlib', 'Machine Learning'],
        schedule: '매주 화, 목 19:00-21:00'
    },
]

export default function CourseList() {
    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        현재 진행 중인 교육과정
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        다양한 경험을 지닌 시니어 분들이 직접 가르치는 교육과정입니다
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {courses.map((course, index) => (
                        <motion.div
                            key={course.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
                        >
                            {/* 과정 이미지 */}
                            <div className="relative h-48 bg-gradient-to-br from-green-100 to-blue-100">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                                        <span className="text-2xl font-bold text-white">
                                            {course.title.charAt(0)}
                                        </span>
                                    </div>
                                </div>
                                <div className="absolute top-4 right-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${course.level === '초급'
                                            ? 'bg-green-100 text-green-800'
                                            : 'bg-blue-100 text-blue-800'
                                        }`}>
                                        {course.level}
                                    </span>
                                </div>
                            </div>

                            {/* 과정 정보 */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {course.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                    {course.description}
                                </p>

                                {/* 강사 정보 */}
                                <div className="flex items-center mb-4">
                                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                                        <span className="text-sm font-medium text-gray-600">
                                            {course.instructor.charAt(0)}
                                        </span>
                                    </div>
                                    <span className="text-sm text-gray-600">{course.instructor}</span>
                                </div>

                                {/* 과정 세부 정보 */}
                                <div className="grid grid-cols-2 gap-4 mb-4">
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Clock className="w-4 h-4 mr-2" />
                                        {course.duration}
                                    </div>
                                    <div className="flex items-center text-sm text-gray-600">
                                        <Users className="w-4 h-4 mr-2" />
                                        {course.students}명
                                    </div>
                                </div>

                                {/* 스킬 태그 */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {course.skills.slice(0, 3).map((skill, skillIndex) => (
                                        <span
                                            key={skillIndex}
                                            className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                    {course.skills.length > 3 && (
                                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                                            +{course.skills.length - 3}
                                        </span>
                                    )}
                                </div>

                                {/* 평점 및 가격 */}
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center">
                                        <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                                        <span className="text-sm font-medium text-gray-900">{course.rating}</span>
                                    </div>
                                    <span className="text-lg font-bold text-blue-600">{course.price}</span>
                                </div>

                                {/* 일정 정보 */}
                                <div className="text-sm text-gray-600 mb-4">
                                    📅 {course.schedule}
                                </div>

                                {/* 수강 신청 버튼 */}
                                <button className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-green-700 hover:to-blue-700 transition-all duration-300">
                                    수강 신청하기
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* 교육 문의 안내 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-center mt-16"
                >
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            맞춤형 교육과정이 필요하신가요?
                        </h3>
                        <p className="text-gray-600 mb-6">
                            기업이나 단체를 위한 맞춤형 교육과정도 제공합니다
                        </p>
                        <button className="bg-gradient-to-r from-green-600 to-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:from-green-700 hover:to-blue-700 transition-all duration-300">
                            교육 문의하기
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
