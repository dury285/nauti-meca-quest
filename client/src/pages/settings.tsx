import { useState } from "react";
import * as React from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { User } from "@shared/schema";
import { Header } from "@/components/layout/Header";
import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { 
  Settings as SettingsIcon, 
  User as UserIcon, 
  Palette, 
  Bell, 
  Clock, 
  Shield,
  Smartphone,
  Monitor,
  Target,
  Award
} from "lucide-react";

// Form schema for user settings
const settingsSchema = z.object({
  name: z.string().min(1, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  rank: z.string().optional(),
  theme: z.enum(["civil", "military", "nautical"]),
  notifications: z.boolean(),
  autoScheduling: z.boolean(),
  studyGoal: z.number().min(1, "Minimum 1 heure").max(12, "Maximum 12 heures"),
  fitnessGoal: z.number().min(1, "Minimum 1 session").max(7, "Maximum 7 sessions"),
  workScheduleFlexibility: z.enum(["low", "medium", "high"]),
  preferredStudyTime: z.enum(["morning", "afternoon", "evening", "night"]),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

const themeOptions = [
  { value: "civil", label: "Civil", description: "Interface épurée et moderne" },
  { value: "military", label: "Militaire", description: "Style tactical et structuré" },
  { value: "nautical", label: "Nautique", description: "Ambiance maritime et marine" },
];

const flexibilityOptions = [
  { value: "low", label: "Faible", description: "Horaires fixes, peu de changements" },
  { value: "medium", label: "Moyenne", description: "Quelques ajustements possibles" },
  { value: "high", label: "Élevée", description: "Horaires variables chaque semaine" },
];

const studyTimeOptions = [
  { value: "morning", label: "Matin", description: "6h00 - 12h00" },
  { value: "afternoon", label: "Après-midi", description: "12h00 - 18h00" },
  { value: "evening", label: "Soir", description: "18h00 - 22h00" },
  { value: "night", label: "Nuit", description: "22h00 - 6h00" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const { toast } = useToast();

  // Query for user data
  const { data: user, isLoading } = useQuery<User>({
    queryKey: ["/api/users", "demo-user-1"],
  });

  // Mutation for updating user settings
  const updateUserMutation = useMutation({
    mutationFn: (data: Partial<User>) => 
      fetch(`/api/users/demo-user-1`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      }).then(res => res.json()),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users", "demo-user-1"] });
      toast({
        title: "Paramètres mis à jour",
        description: "Vos préférences ont été sauvegardées avec succès.",
      });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible de sauvegarder les paramètres.",
        variant: "destructive",
      });
    },
  });

  const form = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      rank: user?.rank || "Aspirant",
      theme: (user?.theme as "civil" | "military" | "nautical") || "military",
      notifications: true,
      autoScheduling: true,
      studyGoal: 3,
      fitnessGoal: 4,
      workScheduleFlexibility: "high",
      preferredStudyTime: "evening",
    },
  });

  // Update form when user data loads
  React.useEffect(() => {
    if (user && !form.formState.isDirty) {
      form.reset({
        name: user.name,
        email: user.email,
        rank: user.rank || "Aspirant",
        theme: (user.theme as "civil" | "military" | "nautical") || "military",
        notifications: true,
        autoScheduling: true,
        studyGoal: 3,
        fitnessGoal: 4,
        workScheduleFlexibility: "high",
        preferredStudyTime: "evening",
      });
    }
  }, [user, form]);

  const onSubmit = (data: SettingsFormData) => {
    updateUserMutation.mutate({
      name: data.name,
      email: data.email,
      rank: data.rank,
      theme: data.theme,
    });
  };

  const tabs = [
    { id: "profile", label: "Profil", icon: UserIcon },
    { id: "appearance", label: "Apparence", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "study", label: "Étude", icon: Target },
    { id: "privacy", label: "Confidentialité", icon: Shield },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <Sidebar />
            <div className="lg:col-span-3">
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader>
                      <div className="h-6 bg-slate-200 rounded w-1/3"></div>
                      <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="h-10 bg-slate-200 rounded"></div>
                      <div className="h-10 bg-slate-200 rounded"></div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <Sidebar />
          
          <div className="lg:col-span-3">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-800">Paramètres</h1>
              <p className="text-slate-600">Personnalisez votre expérience NavyStudy Pro</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Settings Navigation */}
              <div className="lg:col-span-1">
                <Card className="p-4">
                  <nav className="space-y-1">
                    {tabs.map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        onClick={() => setActiveTab(id)}
                        className={`w-full flex items-center space-x-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                          activeTab === id
                            ? "bg-navy-50 text-navy-700"
                            : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                        }`}
                      >
                        <Icon size={16} />
                        <span>{label}</span>
                      </button>
                    ))}
                  </nav>
                </Card>
              </div>

              {/* Settings Content */}
              <div className="lg:col-span-3">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    {/* Profile Settings */}
                    {activeTab === "profile" && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <UserIcon size={20} />
                            <span>Informations personnelles</span>
                          </CardTitle>
                          <CardDescription>
                            Gérez vos informations de profil et vos préférences de compte.
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <FormField
                              control={form.control}
                              name="name"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Nom complet</FormLabel>
                                  <FormControl>
                                    <Input placeholder="Votre nom" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            
                            <FormField
                              control={form.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Email</FormLabel>
                                  <FormControl>
                                    <Input type="email" placeholder="votre.email@example.com" {...field} />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <FormField
                            control={form.control}
                            name="rank"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Grade militaire (optionnel)</FormLabel>
                                <Select onValueChange={field.onChange} value={field.value}>
                                  <FormControl>
                                    <SelectTrigger>
                                      <SelectValue placeholder="Choisir un grade" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    <SelectItem value="Aspirant">Aspirant</SelectItem>
                                    <SelectItem value="Élève Officier">Élève Officier</SelectItem>
                                    <SelectItem value="Enseigne">Enseigne</SelectItem>
                                    <SelectItem value="Lieutenant">Lieutenant</SelectItem>
                                    <SelectItem value="Capitaine">Capitaine</SelectItem>
                                  </SelectContent>
                                </Select>
                                <FormDescription>
                                  Utilisé pour personnaliser l'interface selon la hiérarchie militaire.
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                            <div>
                              <p className="text-sm font-medium text-slate-800">Niveau actuel</p>
                              <p className="text-xs text-slate-500">Basé sur votre progression</p>
                            </div>
                            <Badge variant="outline" className="text-lg px-3 py-1">
                              Niveau {user?.level || 1}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Appearance Settings */}
                    {activeTab === "appearance" && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Palette size={20} />
                            <span>Apparence</span>
                          </CardTitle>
                          <CardDescription>
                            Personnalisez l'apparence de l'application selon vos préférences.
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <FormField
                            control={form.control}
                            name="theme"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Thème de l'interface</FormLabel>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                                  {themeOptions.map((option) => (
                                    <div
                                      key={option.value}
                                      className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                                        field.value === option.value
                                          ? "border-navy-500 bg-navy-50"
                                          : "border-slate-200 hover:border-slate-300"
                                      }`}
                                      onClick={() => field.onChange(option.value)}
                                    >
                                      <h4 className="font-medium text-slate-800">{option.label}</h4>
                                      <p className="text-sm text-slate-500">{option.description}</p>
                                    </div>
                                  ))}
                                </div>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <Separator />

                          <div className="space-y-4">
                            <h4 className="font-medium text-slate-800">Compatibilité des appareils</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="flex items-center space-x-3 p-3 border border-slate-200 rounded-lg">
                                <Monitor className="text-emerald-600" size={20} />
                                <div>
                                  <p className="text-sm font-medium text-slate-800">PC / Desktop</p>
                                  <p className="text-xs text-slate-500">Interface optimisée</p>
                                </div>
                                <Badge className="ml-auto bg-emerald-100 text-emerald-700">Actif</Badge>
                              </div>
                              <div className="flex items-center space-x-3 p-3 border border-slate-200 rounded-lg">
                                <Smartphone className="text-emerald-600" size={20} />
                                <div>
                                  <p className="text-sm font-medium text-slate-800">Mobile</p>
                                  <p className="text-xs text-slate-500">Responsive design</p>
                                </div>
                                <Badge className="ml-auto bg-emerald-100 text-emerald-700">Actif</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Study Settings */}
                    {activeTab === "study" && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Target size={20} />
                            <span>Préférences d'étude</span>
                          </CardTitle>
                          <CardDescription>
                            Configurez vos objectifs et préférences pour optimiser votre planning d'études.
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormField
                              control={form.control}
                              name="studyGoal"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Objectif d'étude quotidien</FormLabel>
                                  <FormControl>
                                    <Select onValueChange={(value) => field.onChange(parseInt(value))} value={field.value?.toString()}>
                                      <SelectTrigger>
                                        <SelectValue placeholder="Choisir un objectif" />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="1">1 heure par jour</SelectItem>
                                        <SelectItem value="2">2 heures par jour</SelectItem>
                                        <SelectItem value="3">3 heures par jour</SelectItem>
                                        <SelectItem value="4">4 heures par jour</SelectItem>
                                        <SelectItem value="6">6 heures par jour</SelectItem>
                                        <SelectItem value="8">8 heures par jour</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </FormControl>
                                  <FormDescription>
                                    Utilisé pour planifier automatiquement vos sessions d'étude.
                                  </FormDescription>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="preferredStudyTime"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Créneaux préférés</FormLabel>
                                  <div className="space-y-2">
                                    {studyTimeOptions.map((option) => (
                                      <div
                                        key={option.value}
                                        className={`border rounded-lg p-3 cursor-pointer transition-all ${
                                          field.value === option.value
                                            ? "border-navy-500 bg-navy-50"
                                            : "border-slate-200 hover:border-slate-300"
                                        }`}
                                        onClick={() => field.onChange(option.value)}
                                      >
                                        <div className="flex items-center justify-between">
                                          <h5 className="font-medium text-slate-800">{option.label}</h5>
                                          <Clock size={16} className="text-slate-400" />
                                        </div>
                                        <p className="text-xs text-slate-500">{option.description}</p>
                                      </div>
                                    ))}
                                  </div>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <Separator />

                          <FormField
                            control={form.control}
                            name="workScheduleFlexibility"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel>Flexibilité des horaires de travail</FormLabel>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
                                  {flexibilityOptions.map((option) => (
                                    <div
                                      key={option.value}
                                      className={`border rounded-lg p-4 cursor-pointer transition-all ${
                                        field.value === option.value
                                          ? "border-navy-500 bg-navy-50"
                                          : "border-slate-200 hover:border-slate-300"
                                      }`}
                                      onClick={() => field.onChange(option.value)}
                                    >
                                      <h4 className="font-medium text-slate-800">{option.label}</h4>
                                      <p className="text-sm text-slate-500">{option.description}</p>
                                    </div>
                                  ))}
                                </div>
                                <FormDescription>
                                  Plus la flexibilité est élevée, plus l'IA adaptera votre planning automatiquement.
                                </FormDescription>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </CardContent>
                      </Card>
                    )}

                    {/* Notifications Settings */}
                    {activeTab === "notifications" && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Bell size={20} />
                            <span>Notifications</span>
                          </CardTitle>
                          <CardDescription>
                            Gérez comment et quand vous souhaitez recevoir des notifications.
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <div className="space-y-4">
                            <FormField
                              control={form.control}
                              name="notifications"
                              render={({ field }) => (
                                <FormItem className="flex items-center justify-between space-y-0 rounded-lg border p-4">
                                  <div className="space-y-0.5">
                                    <FormLabel className="text-base">Notifications push</FormLabel>
                                    <FormDescription>
                                      Recevez des rappels pour vos sessions d'étude et d'entraînement.
                                    </FormDescription>
                                  </div>
                                  <FormControl>
                                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                                  </FormControl>
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="autoScheduling"
                              render={({ field }) => (
                                <FormItem className="flex items-center justify-between space-y-0 rounded-lg border p-4">
                                  <div className="space-y-0.5">
                                    <FormLabel className="text-base">Planning automatique</FormLabel>
                                    <FormDescription>
                                      L'IA crée automatiquement votre planning selon vos disponibilités.
                                    </FormDescription>
                                  </div>
                                  <FormControl>
                                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                                  </FormControl>
                                </FormItem>
                              )}
                            />
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Privacy Settings */}
                    {activeTab === "privacy" && (
                      <Card>
                        <CardHeader>
                          <CardTitle className="flex items-center space-x-2">
                            <Shield size={20} />
                            <span>Confidentialité et sécurité</span>
                          </CardTitle>
                          <CardDescription>
                            Contrôlez vos données et la confidentialité de votre compte.
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                          <div className="space-y-4">
                            <div className="rounded-lg border border-slate-200 p-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-medium text-slate-800">Données locales</h4>
                                  <p className="text-sm text-slate-500">Vos données sont stockées localement et de façon sécurisée</p>
                                </div>
                                <Badge className="bg-emerald-100 text-emerald-700">Sécurisé</Badge>
                              </div>
                            </div>

                            <div className="rounded-lg border border-slate-200 p-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-medium text-slate-800">Sauvegarde automatique</h4>
                                  <p className="text-sm text-slate-500">Vos progrès sont sauvegardés automatiquement</p>
                                </div>
                                <Badge className="bg-blue-100 text-blue-700">Activé</Badge>
                              </div>
                            </div>

                            <div className="rounded-lg border border-slate-200 p-4">
                              <div className="flex items-center justify-between">
                                <div>
                                  <h4 className="font-medium text-slate-800">Mode hors ligne</h4>
                                  <p className="text-sm text-slate-500">Fonctionnalités disponibles sans connexion internet</p>
                                </div>
                                <Badge variant="outline">Bientôt disponible</Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {/* Save Button */}
                    <div className="flex justify-end space-x-3">
                      <Button type="submit" className="bg-navy-500 hover:bg-navy-600" disabled={updateUserMutation.isPending}>
                        {updateUserMutation.isPending ? "Sauvegarde..." : "Sauvegarder les paramètres"}
                      </Button>
                    </div>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}