/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MapPin, UserPlus } from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { ActionLinkCard } from './components/ActionLinkCard';
import { WhatsAppIcon } from './components/WhatsAppIcon';

const AVATAR_SRC = '/assets/aistudio/Marcas_do_Grupo_Botica_rio_b4cd6988.png';
const SKALE_LOGO_SRC = '/assets/aistudio/logomarca_skale_ef9afbc7.png';

const LINKS = {
  reseller: 'https://revenda.boticario.com.br/',
  whatsapp:
    'https://wa.me/5564992643333?text=Ol%C3%A1%2C%20vim%20pelo%20instagram%20e%20quero%20falar%20no%20Espa%C3%A7o%20do%20Revendedor%20de%20Itumbiara.',
  location: 'https://www.google.com/maps?q=-18.4174007,-49.2224386&z=17&hl=pt-BR',
  skale: 'https://www.instagram.com/skale.business/',
} as const;

export default function App() {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [skaleLogoFailed, setSkaleLogoFailed] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh w-full flex-col overflow-x-hidden bg-[#1D0E20] text-white selection:bg-[#D83292]/40 selection:text-white">
        {/* Sophisticated multi-color Grupo Boticário ambient gradient canvas */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
          {/* Base tonal sweep matching brand gradient axis */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(148deg, #3A1432 0%, #59354E 34%, #2B172C 62%, #004E49 100%)',
            }}
          />

          {/* Top-left vibrant magenta & wine atmospheric bloom */}
          <div
            className="animate-ambient-a absolute -top-[22%] -left-[22%] h-[74vh] w-[86vw] max-w-[780px] rounded-full opacity-75 blur-[95px]"
            style={{
              background:
                'radial-gradient(circle at 42% 42%, rgba(216, 50, 146, 0.72) 0%, rgba(152, 27, 50, 0.48) 46%, rgba(89, 53, 78, 0) 78%)',
            }}
          />

          {/* Bottom-right emerald & petrol atmospheric bloom */}
          <div
            className="animate-ambient-b absolute -right-[20%] -bottom-[18%] h-[70vh] w-[82vw] max-w-[760px] rounded-full opacity-80 blur-[100px]"
            style={{
              background:
                'radial-gradient(circle at 55% 55%, rgba(0, 168, 120, 0.62) 0%, rgba(0, 107, 99, 0.48) 48%, rgba(29, 14, 32, 0) 78%)',
            }}
          />

          {/* Subtle center-top specular veil for depth & contrast */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 80% 55% at 50% 14%, rgba(255, 255, 255, 0.06) 0%, rgba(18, 8, 20, 0.34) 72%, rgba(14, 7, 17, 0.54) 100%)',
            }}
          />

          {/* Ultra-delicate architectural grid sheen */}
          <div
            className="absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(255, 255, 255, 0.7) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
        </div>

        {/* Centered mobile-first container (max 480px) */}
        <main className="relative z-10 mx-auto flex w-full max-w-[480px] flex-1 flex-col justify-between px-5 pt-9 pb-7 sm:px-6 sm:pt-12 sm:pb-9">
          <div className="flex flex-col items-center">
            {/* Header & Avatar */}
            <motion.header
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex w-full flex-col items-center text-center"
            >
              {/* 120px circular official avatar with luminous gradient ring */}
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="animate-halo-breathe absolute -inset-2 rounded-full opacity-75 blur-md"
                  style={{
                    background:
                      'linear-gradient(135deg, #D83292 0%, #981B32 36%, #59354E 64%, #00A878 100%)',
                  }}
                />
                <div
                  className="relative h-[120px] w-[120px] rounded-full p-[2.5px] shadow-[0_14px_34px_-6px_rgba(0,0,0,0.55)]"
                  style={{
                    background:
                      'linear-gradient(135deg, #D83292 0%, #981B32 35%, rgba(255,255,255,0.75) 60%, #00A878 100%)',
                  }}
                >
                  <div className="h-full w-full overflow-hidden rounded-full bg-[#2B1228]">
                    {!avatarFailed ? (
                      <img
                        src={AVATAR_SRC}
                        alt="Revendedores Grupo Boticário — Marcas Oficiais"
                        referrerPolicy="no-referrer"
                        onError={() => setAvatarFailed(true)}
                        className="h-full w-full rounded-full object-cover select-none"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#D83292] via-[#981B32] to-[#006B63] text-center text-xs font-semibold leading-tight text-white">
                        Grupo Boticário
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Location & Brand Title */}
              <p className="mt-5 text-[15px] font-medium tracking-[0.04em] text-white/90 sm:text-base">
                Espaço do Revendedor
              </p>

              <h1 className="mt-1 text-[24px] font-bold leading-tight tracking-[0.12em] text-white sm:text-[26px]">
                ITUMBIARA – GO
              </h1>

              {/* Luminous gradient hairline accent */}
              <div
                aria-hidden="true"
                className="mt-3 h-[2px] w-16 rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg, #D83292 0%, rgba(255,255,255,0.85) 50%, #00A878 100%)',
                }}
              />

              {/* Headline phrase */}
              <p className="mt-4 max-w-[360px] text-balance text-[15.5px] font-medium leading-[1.45] text-white sm:text-[16px]">
                Transforme sua paixão por beleza em novas oportunidades.
              </p>

              {/* Complementary text */}
              <p className="mt-2 max-w-[385px] text-balance text-[13px] font-normal leading-[1.6] text-white/80 sm:text-[13.5px]">
                Revenda as marcas que os brasileiros amam e construa novas possibilidades para o seu futuro.
              </p>
            </motion.header>

            {/* Primary Action Buttons */}
            <nav
              aria-label="Links principais do Espaço do Revendedor"
              className="mt-7 flex w-full flex-col gap-3.5 sm:mt-8 sm:gap-4"
            >
              <ActionLinkCard
                href={LINKS.reseller}
                variant="primary"
                delay={0.08}
                title="Seja um revendedor"
                subtitle="Comece sua jornada no universo da beleza."
                icon={<UserPlus className="h-[22px] w-[22px]" strokeWidth={2} aria-hidden="true" />}
              />

              <ActionLinkCard
                href={LINKS.whatsapp}
                variant="whatsapp"
                delay={0.15}
                title="Fale com nosso Espaço do Revendedor"
                subtitle="Atendimento pelo WhatsApp."
                icon={<WhatsAppIcon className="h-[23px] w-[23px]" />}
              />

              <ActionLinkCard
                href={LINKS.location}
                variant="location"
                delay={0.22}
                title="Conheça nosso Espaço do Revendedor"
                subtitle="Veja nossa localização e trace sua rota."
                icon={<MapPin className="h-[22px] w-[22px]" strokeWidth={2} aria-hidden="true" />}
              />
            </nav>
          </div>

          {/* Mandatory Skale Marketing Signature Module */}
          <motion.footer
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 w-full sm:mt-10"
          >
            <a
              href={LINKS.skale}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Gestão em Marketing por Skale Marketing — Visitar Instagram oficial"
              className="group relative flex w-full items-center justify-between gap-3.5 overflow-hidden rounded-2xl border border-white/18 bg-black/30 px-4 py-3 backdrop-blur-xl shadow-[0_10px_28px_-10px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-black/40 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/85 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1D0E20]"
            >
              {/* Subtle top sheen */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/[0.06] via-transparent to-white/[0.04]"
              />

              {/* Left copy */}
              <span className="relative z-10 flex-1 text-left text-[11.5px] font-medium leading-[1.4] tracking-[0.01em] text-white/88 transition-colors duration-200 group-hover:text-white sm:text-[12px]">
                Gestão em Marketing por{' '}
                <span className="font-semibold text-white">Skale Marketing</span>
              </span>

              {/* Center elegant vertical hairline divider */}
              <span
                aria-hidden="true"
                className="relative z-10 h-8 w-px shrink-0 bg-gradient-to-b from-transparent via-white/35 to-transparent"
              />

              {/* Right official Skale Marketing logo */}
              <span className="relative z-10 flex shrink-0 items-center justify-end">
                {!skaleLogoFailed ? (
                  <img
                    src={SKALE_LOGO_SRC}
                    alt="Skale Marketing"
                    referrerPolicy="no-referrer"
                    onError={() => setSkaleLogoFailed(true)}
                    className="h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] select-none sm:h-12"
                  />
                ) : (
                  <span className="text-sm font-bold tracking-tight text-white">
                    Skale Marketing
                  </span>
                )}
              </span>
            </a>
          </motion.footer>
        </main>
      </div>
    </MotionConfig>
  );
}
