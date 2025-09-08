import Link from 'next/link'
import { Palette, Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* 로고 및 소개 */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                <Palette className="w-5 h-5 text-white" />
                            </div>
                            <span className="text-xl font-bold">디지털 창작소</span>
                        </div>
                        <p className="text-gray-300 mb-4 max-w-md">
                            3D 모델링과 블록코딩교육을 수강한 사람들이 모여, 디지털 기술을 함께 배우고 실습하며,
                            지역사회에 기여하는 다양한 프로젝트를 추진하는 커뮤니티입니다.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://www.facebook.com/profile.php?id=61579929462788" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">Facebook</span>
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                            </a>
                            <a href="https://www.instagram.com/digital_changjakso" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">Instagram</span>
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.83-9.281H7.83v6.281h8.449V7.707z" />
                                </svg>
                            </a>
                            <a href="https://www.youtube.com/@digital_changjakso" className="text-gray-400 hover:text-white transition-colors">
                                <span className="sr-only">Youtube</span>
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* 빠른 링크 */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">빠른 링크</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/community" className="text-gray-300 hover:text-white transition-colors">
                                    커뮤니티 소개
                                </Link>
                            </li>
                            <li>
                                <Link href="/courses" className="text-gray-300 hover:text-white transition-colors">
                                    교육과정
                                </Link>
                            </li>
                            <li>
                                <Link href="/projects" className="text-gray-300 hover:text-white transition-colors">
                                    프로젝트
                                </Link>
                            </li>
                            <li>
                                <Link href="/gangdong-festival" className="text-gray-300 hover:text-white transition-colors">
                                    강동오플제
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* 연락처 */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">연락처</h3>
                        <ul className="space-y-2">
                            <li className="flex items-center space-x-2">
                                <MapPin className="w-4 h-4 text-gray-400" />
                                <span className="text-gray-300">서울시 강동구</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <Phone className="w-4 h-4 text-gray-400" />
                                <span className="text-gray-300">02-1234-5678</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <Mail className="w-4 h-4 text-gray-400" />
                                <span className="text-gray-300">digitalchangjakso@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                    <p className="text-gray-400">
                        © 2025 디지털 창작소. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    )
}
