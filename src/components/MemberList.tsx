'use client'

import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'
import Image from 'next/image'

// 임시 회원 데이터 (나중에 Supabase에서 가져올 예정)
const members = [
    {
        id: 1,
        name: '김',
        role: '3D 모델링 전문가',
        bio: '3D 모델링에 특화된 전문가입니다. 다양한 3D 프로젝트를 진행하고 있습니다.',
        skills: ['Blender', 'Maya', '3D Printing', 'Animation'],
        profileImage: '/api/placeholder/300/300',
        socialLinks: {
            github: 'https://github.com/kimdigital',
            linkedin: 'https://linkedin.com/in/kimdigital',
            email: 'kimdigital@example.com'
        }
    },
    {
        id: 2,
        name: '박',
        role: '아두이노 보드 전문가',
        bio: '아두이노 보드와 블록코딩을 담당하고 있습니다. 다양한 프로젝트를 진행하고 있습니다.',
        skills: ['React', 'Node.js', 'Python', 'Flutter'],
        profileImage: '/api/placeholder/300/300',
        socialLinks: {
            github: 'https://github.com/parkcoding',
            linkedin: 'https://linkedin.com/in/parkcoding',
            email: 'parkcoding@example.com'
        }
    },
    {
        id: 3,
        name: '이',
        role: '보드 게임 전문가',
        bio: '보드 게임에 특화된 전문가입니다. 다양한 보드 게임을 진행하고 있습니다.',
        skills: ['Figma', 'Adobe XD', 'Photoshop', 'Illustrator'],
        profileImage: '/api/placeholder/300/300',
        socialLinks: {
            github: 'https://github.com/leechangjak',
            linkedin: 'https://linkedin.com/in/leechangjak',
            email: 'leechangjak@example.com'
        }
    },
]
export default function MemberList() {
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
                        커뮤니티 회원들을 소개합니다
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        다양한 분야의 분들이 모여 함께 성장하고 있습니다
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {members.map((member, index) => (
                        <motion.div
                            key={member.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
                        >
                            {/* 프로필 이미지 */}
                            <div className="relative h-64 bg-gradient-to-br from-blue-100 to-purple-100">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                                        <span className="text-4xl font-bold text-white">
                                            {member.name.charAt(0)}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* 회원 정보 */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">
                                    {member.name}
                                </h3>
                                <p className="text-blue-600 font-medium mb-3">
                                    {member.role}
                                </p>
                                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                    {member.bio}
                                </p>

                                {/* 스킬 태그 */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {member.skills.map((skill, skillIndex) => (
                                        <span
                                            key={skillIndex}
                                            className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                {/* 소셜 링크 */}
                                <div className="flex space-x-3">
                                    {member.socialLinks.github && (
                                        <a
                                            href={member.socialLinks.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                        >
                                            <Github className="w-4 h-4 text-gray-600" />
                                        </a>
                                    )}
                                    {member.socialLinks.linkedin && (
                                        <a
                                            href={member.socialLinks.linkedin}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                        >
                                            <Linkedin className="w-4 h-4 text-gray-600" />
                                        </a>
                                    )}
                                    {member.socialLinks.email && (
                                        <a
                                            href={`mailto:${member.socialLinks.email}`}
                                            className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                        >
                                            <Mail className="w-4 h-4 text-gray-600" />
                                        </a>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* 회원 가입 안내 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-center mt-16"
                >
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            함께 성장하고 싶으신가요?
                        </h3>
                        <p className="text-gray-600 mb-6">
                            디지털 창작소에 참여하여 함께 배우고 성장해보세요
                        </p>
                        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition-all duration-300">
                            회원 가입하기
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
