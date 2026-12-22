import { brand } from '../../data/images';
import cx from '../../utils/cx';

/**
 * Full-bleed background media for editorial bands (heroes, craftsmanship,
 * closing calls to action). When no `src` is configured the band renders a
 * warm archival gradient with a faint sunburst watermark, then the same
 * dark overlay as the reference design — so the composition, contrast and
 * dimensions stay identical before the photograph arrives.
 */
export default function BackgroundMedia({
  image,
  className = '',
  overlayClassName = 'bg-obsidian-black/75',
  contentClassName = '',
  parallax = true,
  priority = false,
  children,
  as: Tag = 'section',
}) {
  const { src = '', alt = '', position } = image || {};
  const available = Boolean(src);

  return (
    <Tag
      className={cx('relative isolate overflow-hidden bg-surface', className)}
    >
      <div
        className="absolute inset-0 overflow-hidden"
        aria-hidden={available ? undefined : 'true'}
        role={available ? 'img' : undefined}
        aria-label={available ? alt : undefined}
      >
        <div
          data-anim={parallax ? 'parallax' : undefined}
          className="absolute inset-[-5%]"
        >
          {available ? (
            <>
              <img
                src={src}
                alt=""
                draggable="false"
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                style={{ objectPosition: position || 'center' }}
                className="h-full w-full object-cover"
              />
            </>
          ) : (
            <div className="media-backdrop absolute inset-0 flex items-center justify-center">
              {brand.emblemCream.src && (
                <img
                  src={brand.emblemCream.src}
                  alt=""
                  width="1600"
                  height="756"
                  draggable="false"
                  className="w-[64%] max-w-[720px] object-contain opacity-40 sm:w-[46%]"
                />
              )}
            </div>
          )}
        </div>
      </div>

      {overlayClassName && (
        <div
          className={cx('pointer-events-none absolute inset-0', overlayClassName)}
          aria-hidden="true"
        />
      )}

      <div className={cx('relative z-10', contentClassName)}>{children}</div>
    </Tag>
  );
}
