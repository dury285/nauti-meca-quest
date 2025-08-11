import { useQuery } from "@tanstack/react-query";
import { ScheduleEvent } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Settings, TrainTrack, Cog, Microchip, Book } from "lucide-react";

const eventIcons = {
  cardio: TrainTrack,
  mecatronics: Cog,
  electronics: Microchip,
  general: Book,
};

const eventColors = {
  training: "border-red-500 bg-slate-50",
  study: "border-blue-500 bg-emerald-50",
};

const categoryColors = {
  cardio: "bg-red-100 text-red-600",
  mecatronics: "bg-blue-100 text-blue-600",
  electronics: "bg-yellow-100 text-yellow-600",
  general: "bg-navy-100 text-navy-600",
};

export function TodaySchedule() {
  const today = new Date().toISOString().split('T')[0];
  
  const { data: events, isLoading } = useQuery<ScheduleEvent[]>({
    queryKey: ["/api/users", "demo-user-1", "schedule"],
    // TODO: Add date parameter when backend supports it
    // queryFn: () => fetch(`/api/users/demo-user-1/schedule?date=${today}`).then(res => res.json()),
  });

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mt-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-slate-800">Planning d'Aujourd'hui</h3>
          <div className="w-24 h-8 bg-slate-300 rounded animate-pulse"></div>
        </div>

        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center space-x-4 p-3 bg-slate-50 rounded-lg animate-pulse">
              <div className="w-12 h-4 bg-slate-300 rounded"></div>
              <div className="w-8 h-8 bg-slate-300 rounded-full"></div>
              <div className="flex-1 space-y-1">
                <div className="w-32 h-4 bg-slate-300 rounded"></div>
                <div className="w-24 h-3 bg-slate-300 rounded"></div>
              </div>
              <div className="w-12 h-3 bg-slate-300 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const todayEvents = events?.filter(event => {
    const eventDate = new Date(event.scheduledAt).toDateString();
    const todayDate = new Date().toDateString();
    return eventDate === todayDate;
  }) || [];

  const sortedEvents = todayEvents.sort((a, b) => 
    new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
  );

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mt-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-800">Planning d'Aujourd'hui</h3>
        <Button 
          className="px-4 py-2 bg-navy-500 text-white text-sm rounded-lg hover:bg-navy-600"
          size="sm"
        >
          Personnaliser
        </Button>
      </div>

      {sortedEvents.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-slate-500">Aucun événement planifié aujourd'hui</p>
        </div>
      ) : (
        <div className="space-y-3">
          {sortedEvents.map((event) => {
            const eventTime = new Date(event.scheduledAt).toLocaleTimeString('fr-FR', { 
              hour: '2-digit', 
              minute: '2-digit' 
            });
            
            const Icon = eventIcons[event.category as keyof typeof eventIcons] || Book;
            const borderColor = eventColors[event.type as keyof typeof eventColors] || eventColors.study;
            const iconColor = categoryColors[event.category as keyof typeof categoryColors] || categoryColors.general;

            return (
              <div key={event.id} className={`flex items-center space-x-4 p-3 ${borderColor} rounded-lg border-l-4`}>
                <div className="text-sm font-medium text-slate-600 w-16">{eventTime}</div>
                <div className={`w-8 h-8 ${iconColor} rounded-full flex items-center justify-center`}>
                  <Icon size={16} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-slate-800">{event.title}</h4>
                  <p className="text-sm text-slate-500">{event.description}</p>
                </div>
                <div className="text-xs text-slate-500">+{event.xpReward} XP</div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
