import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContactSubmission } from "@shared/schema";
import { Mail, Phone, Calendar, MessageSquare } from "lucide-react";

export default function ContactManagement() {
  const { data: submissions, isLoading } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/admin/contact-submissions"],
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-gray-900">Contact Submissions</h2>
        <Badge variant="outline" className="text-sm">
          {submissions?.length || 0} submissions
        </Badge>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Contact Form Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-24 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          ) : submissions && submissions.length > 0 ? (
            <div className="space-y-6">
              {submissions.map((submission, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6 bg-white hover:shadow-md transition-shadow">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-nox-blue bg-opacity-10 rounded-full flex items-center justify-center">
                          <Mail className="h-5 w-5 text-nox-blue" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 text-lg">{submission.name}</h3>
                          <p className="text-gray-600">{submission.email}</p>
                        </div>
                      </div>
                      
                      {submission.phone && (
                        <div className="flex items-center space-x-3 text-gray-600">
                          <Phone className="h-4 w-4" />
                          <span>{submission.phone}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center space-x-3 text-gray-500 text-sm">
                        <Calendar className="h-4 w-4" />
                        <span>
                          Submitted {submission.date ? new Date(submission.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          }) : 'Recently'}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <MessageSquare className="h-5 w-5 text-gray-400 mt-1 flex-shrink-0" />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900 mb-2">Message:</h4>
                          <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                              {submission.message}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <MessageSquare className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No contact submissions yet</h3>
              <p className="text-gray-600">
                When visitors submit the contact form, their messages will appear here.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}