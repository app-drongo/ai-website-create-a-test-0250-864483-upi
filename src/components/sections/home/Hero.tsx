'use client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play, Users, Zap, Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Hero() {
  const router = useRouter();

  // ACTION_PLACEHOLDER_START
  const handleStartFreeTrial = () => {
    router.push('/'); // Primary conversion action
  };

  const handleWatchDemo = () => {
    router.push('/'); // Secondary engagement action
  };
  // ACTION_PLACEHOLDER_END

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Content */}
            <div className="space-y-8">
              <div>
                <Badge className="mb-6 bg-primary/10 text-primary border-primary/20">
                  <Zap className="size-3 mr-2" />
                  AI-Powered SaaS Platform
                </Badge>

                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
                  Scale Your Business with
                  <span className="text-primary block">Intelligent Automation</span>
                </h1>

                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  Acme SaaS transforms how tech teams build, deploy, and scale applications.
                  Experience 10x faster development with our cloud-native platform trusted by
                  50,000+ developers.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8 py-6" onClick={handleStartFreeTrial}>
                  Start Free Trial
                  <ArrowRight className="ml-2 size-5" />
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="text-lg px-8 py-6"
                  onClick={handleWatchDemo}
                >
                  <Play className="mr-2 size-5" />
                  Watch Demo
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-8 pt-8 border-t border-border">
                <div className="flex items-center gap-2">
                  <Users className="size-5 text-primary" />
                  <span className="text-sm text-muted-foreground">50K+ Active Users</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="size-5 text-primary" />
                  <span className="text-sm text-muted-foreground">99.99% Uptime SLA</span>
                </div>
              </div>
            </div>

            {/* Right Column - Visual */}
            <div className="relative">
              <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl">
                <div className="space-y-6">
                  {/* Mock Dashboard Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-border">
                    <div className="flex items-center gap-3">
                      <div className="size-8 bg-primary rounded-lg flex items-center justify-center">
                        <Zap className="size-4 text-primary-foreground" />
                      </div>
                      <span className="font-semibold text-foreground">Acme Dashboard</span>
                    </div>
                    <Badge variant="secondary">Live</Badge>
                  </div>

                  {/* Mock Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-muted/50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-foreground">847%</div>
                      <div className="text-sm text-muted-foreground">Performance Boost</div>
                    </div>
                    <div className="bg-muted/50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-foreground">2.3s</div>
                      <div className="text-sm text-muted-foreground">Deploy Time</div>
                    </div>
                  </div>

                  {/* Mock Activity Feed */}
                  <div className="space-y-3">
                    <div className="text-sm font-medium text-foreground">Recent Activity</div>
                    {[
                      { action: 'API deployment completed', time: '2m ago', status: 'success' },
                      { action: 'Database migration started', time: '5m ago', status: 'pending' },
                      { action: 'Security scan passed', time: '12m ago', status: 'success' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-muted/30 rounded-lg">
                        <div
                          className={`size-2 rounded-full ${
                            item.status === 'success' ? 'bg-primary' : 'bg-secondary'
                          }`}
                        />
                        <div className="flex-1">
                          <div className="text-sm text-foreground">{item.action}</div>
                          <div className="text-xs text-muted-foreground">{item.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground rounded-full p-3 shadow-lg">
                <Zap className="size-6" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-secondary text-secondary-foreground rounded-full p-3 shadow-lg">
                <Shield className="size-6" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 size-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 size-96 bg-secondary/5 rounded-full blur-3xl" />
      </div>
    </section>
  );
}
