import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { ScheduleEvent, InsertScheduleEvent } from "@shared/schema";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest } from "@/lib/queryClient";
import { queryClient } from "@/lib/queryClient";
import { Plus, Calendar, Clock, MapPin, BookOpen, Dumbbell } from "lucide-react";

// Form schema for creating events
const eventSchema = z.object({
  title: z.string().min(1, "Le titre est requis"),
  description: z.string().optional(),
  type: z.enum(["study", "training", "work", "personal"]),
  category: z.string().optional(),
  scheduledAt: z.string().min(1, "La date et l'heure sont requises"),
  duration: z.number().min(15, "Durée minimum 15 minutes").max(480, "Durée maximum 8 heures"),
  xpReward: z.number().min(0).max(1000).optional(),
});

type EventFormData = z.infer<typeof eventSchema>;

const typeColors = {
  study: "bg-blue-100 text-blue-700 border-blue-200",
  training: "bg-red-100 text-red-700 border-red-200", 
  work: "bg-green-100 text-green-700 border-green-200",
  personal: "bg-purple-100 text-purple-700 border-purple-200",
};

const typeIcons = {
  study: BookOpen,
  training: Dumbbell,
  work: MapPin,
  personal: Calendar,
};

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Query for schedule events
  const { data: events, isLoading } = useQuery<ScheduleEvent[]>({
    queryKey: ["/api/users", "demo-user-1", "schedule"],
  });

  // Mutation for creating events
  const createEventMutation = useMutation({
    mutationFn: (data: InsertScheduleEvent) => 
      fetch(`/api/users/demo-user-1/schedule`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users", "demo-user-1", "schedule"] });
      setIsDialogOpen(false);
      form.reset();
    },
  });

  const form = useForm<EventFormData>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: "",
      description: "",
      type: "study",
      category: "",
      duration: 60,
      xpReward: 50,
    },
  });

  const onSubmit = (data: EventFormData) => {
    createEventMutation.mutate({
      userId: "demo-user-1",
      title: data.title,
      description: data.description || null,
      type: data.type,
      category: data.category || null,
      scheduledAt: new Date(data.scheduledAt),
      duration: data.duration,
      xpReward: data.xpReward || 50,
      isCompleted: false,
    });
  };

  // Get events for the selected date
  const selectedDateEvents = events?.filter(event => {
    const eventDate = new Date(event.scheduledAt);
    return eventDate.toDateString() === selectedDate.toDateString();
  }).sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()) || [];

  // Generate week view
  const getWeekDays = (date: Date) => {
    const week = [];
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay() + 1); // Start on Monday
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      week.push(day);
    }
    return week;
  };

  const weekDays = getWeekDays(selectedDate);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <Sidebar />
          
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Planning Adaptatif</h1>
                <p className="text-slate-600">Gérez votre emploi du temps BTS + Travail + Sport</p>
              </div>
              
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-navy-500 hover:bg-navy-600">
                    <Plus size={18} className="mr-2" />
                    Ajouter un événement
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Nouvel Événement</DialogTitle>
                  </DialogHeader>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Titre</FormLabel>
                            <FormControl>
                              <Input placeholder="ex: Révision Mécatronique" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="type"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Choisir le type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="study">Étude</SelectItem>
                                <SelectItem value="training">Entraînement</SelectItem>
                                <SelectItem value="work">Travail</SelectItem>
                                <SelectItem value="personal">Personnel</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="scheduledAt"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Date et Heure</FormLabel>
                            <FormControl>
                              <Input type="datetime-local" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="duration"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Durée (minutes)</FormLabel>
                            <FormControl>
                              <Input 
                                type="number" 
                                min="15" 
                                max="480" 
                                {...field} 
                                onChange={e => field.onChange(parseInt(e.target.value))}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Description (optionnel)</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Détails sur l'activité..." {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="flex justify-end space-x-3">
                        <Button 
                          type="button" 
                          variant="ghost" 
                          onClick={() => setIsDialogOpen(false)}
                        >
                          Annuler
                        </Button>
                        <Button 
                          type="submit" 
                          className="bg-navy-500 hover:bg-navy-600"
                          disabled={createEventMutation.isPending}
                        >
                          {createEventMutation.isPending ? "Création..." : "Créer"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </div>

            {/* Week View */}
            <Card className="p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800">Vue Semaine</h3>
                <div className="flex items-center space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      const prevWeek = new Date(selectedDate);
                      prevWeek.setDate(selectedDate.getDate() - 7);
                      setSelectedDate(prevWeek);
                    }}
                  >
                    ← Semaine précédente
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setSelectedDate(new Date())}
                  >
                    Aujourd'hui
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      const nextWeek = new Date(selectedDate);
                      nextWeek.setDate(selectedDate.getDate() + 7);
                      setSelectedDate(nextWeek);
                    }}
                  >
                    Semaine suivante →
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-7 gap-2">
                {weekDays.map((day, index) => {
                  const dayEvents = events?.filter(event => {
                    const eventDate = new Date(event.scheduledAt);
                    return eventDate.toDateString() === day.toDateString();
                  }) || [];
                  
                  const isToday = day.toDateString() === new Date().toDateString();
                  const isSelected = day.toDateString() === selectedDate.toDateString();
                  
                  return (
                    <div 
                      key={index}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        isSelected ? 'border-navy-500 bg-navy-50' : 
                        isToday ? 'border-emerald-500 bg-emerald-50' : 
                        'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                      onClick={() => setSelectedDate(day)}
                    >
                      <div className="text-center">
                        <p className="text-xs text-slate-500 mb-1">
                          {day.toLocaleDateString('fr-FR', { weekday: 'short' })}
                        </p>
                        <p className={`text-sm font-medium ${
                          isToday ? 'text-emerald-700' : 
                          isSelected ? 'text-navy-700' : 
                          'text-slate-800'
                        }`}>
                          {day.getDate()}
                        </p>
                        {dayEvents.length > 0 && (
                          <div className="mt-1 space-y-1">
                            {dayEvents.slice(0, 2).map((event) => (
                              <div 
                                key={event.id}
                                className="w-full h-1 bg-navy-400 rounded"
                              />
                            ))}
                            {dayEvents.length > 2 && (
                              <p className="text-xs text-slate-500">+{dayEvents.length - 2}</p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>

            {/* Daily Events */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-slate-800">
                  {selectedDate.toLocaleDateString('fr-FR', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </h3>
                <Badge variant="outline" className="text-xs">
                  {selectedDateEvents.length} événement{selectedDateEvents.length !== 1 ? 's' : ''}
                </Badge>
              </div>

              {isLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center space-x-4 p-4 bg-slate-50 rounded-lg animate-pulse">
                      <div className="w-12 h-4 bg-slate-300 rounded"></div>
                      <div className="w-8 h-8 bg-slate-300 rounded-full"></div>
                      <div className="flex-1 space-y-1">
                        <div className="w-32 h-4 bg-slate-300 rounded"></div>
                        <div className="w-24 h-3 bg-slate-300 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : selectedDateEvents.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="mx-auto mb-4 text-slate-400" size={48} />
                  <p className="text-slate-500 mb-4">Aucun événement prévu pour cette date</p>
                  <Button 
                    variant="outline"
                    onClick={() => setIsDialogOpen(true)}
                  >
                    <Plus size={16} className="mr-2" />
                    Ajouter un événement
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedDateEvents.map((event) => {
                    const eventTime = new Date(event.scheduledAt).toLocaleTimeString('fr-FR', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    });
                    const endTime = new Date(new Date(event.scheduledAt).getTime() + (event.duration || 60) * 60000)
                      .toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
                    
                    const TypeIcon = typeIcons[event.type as keyof typeof typeIcons] || Calendar;
                    const typeColor = typeColors[event.type as keyof typeof typeColors] || typeColors.study;
                    
                    return (
                      <div key={event.id} className="flex items-center space-x-4 p-4 border border-slate-200 rounded-lg hover:shadow-md transition-shadow">
                        <div className="text-sm font-medium text-slate-600 w-20">
                          {eventTime} - {endTime}
                        </div>
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${typeColor}`}>
                          <TypeIcon size={18} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-slate-800">{event.title}</h4>
                          {event.description && (
                            <p className="text-sm text-slate-500">{event.description}</p>
                          )}
                          <div className="flex items-center space-x-4 mt-2">
                            <Badge variant="outline" className="text-xs">
                              <Clock size={12} className="mr-1" />
                              {event.duration || 60}min
                            </Badge>
                            <Badge variant="outline" className="text-xs text-emerald-600">
                              +{event.xpReward || 50} XP
                            </Badge>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}