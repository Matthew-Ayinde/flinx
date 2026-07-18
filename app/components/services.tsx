import { services, type Service } from "../lib/data";
import { Stagger, StaggerItem } from "./motion";
import { Section, SectionHeader } from "./ui";
import {
  CameraIcon,
  ClapperIcon,
  GridIcon,
  LayoutIcon,
  OrbitIcon,
  PenIcon,
} from "./icons";

const icons: Record<Service["icon"], typeof ClapperIcon> = {
  clapper: ClapperIcon,
  orbit: OrbitIcon,
  layout: LayoutIcon,
  pen: PenIcon,
  camera: CameraIcon,
  grid: GridIcon,
};

export function Services() {
  return (
    <Section id="services">
      <SectionHeader
        eyebrow="Services"
        title="One creative, six disciplines."
        lead="Hire for a single edit or hand over the whole visual layer — everything ships from one brief with one consistent voice."
      />
      <Stagger className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.icon];
          return (
            <StaggerItem key={service.id}>
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-surface p-6 transition-colors hover:bg-surface-raised sm:p-8">
                <span className="flex size-12 items-center justify-center rounded-xl border border-line text-accent">
                  <Icon className="size-5" />
                </span>
                <h3 className="text-xl font-medium tracking-tight">
                  {service.title}
                </h3>
                <p className="text-base leading-7 text-muted">
                  {service.description}
                </p>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </Section>
  );
}
