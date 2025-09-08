import FestivalIntro from '@/components/FestivalIntro'
import FestivalBooth from '@/components/FestivalBooth'
import FestivalSchedule from '@/components/FestivalSchedule'

export default function GangdongFestivalPage() {
    return (
        <div className="min-h-screen">
            <FestivalIntro />
            <FestivalBooth />
            <FestivalSchedule />
        </div>
    )
}
