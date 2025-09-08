import CoursesIntro from '@/components/CoursesIntro'
import CourseList from '@/components/CourseList'

export default function CoursesPage() {
    return (
        <div className="min-h-screen">
            <CoursesIntro />
            <CourseList />
        </div>
    )
}
