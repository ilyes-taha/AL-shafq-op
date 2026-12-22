import { brand, hasImage } from '../../data/images';
import cx from '../../utils/cx';

/**
 * Quiet placeholder shown in place of a photograph that has not been
 * published yet. It fills the exact frame of the final image, so adding a
 * URL later never moves the layout, and it never renders a broken icon.
 */
export function MediaPlaceholder({
  label = 'Image forthcoming',
  tone = 'dark',
  showEmblem = true,
  className = '',
}) {
  const paper = tone === 'paper';

  return (
    <div
      aria-hidden="true"
      className={cx(
        'absolute inset-0 flex flex-col items-center justify-center overflow-hidden select-none',
        paper ? 'media-placeholder--paper' : 'media-placeholder',
        className,
      )}
    >
      {showEmblem && hasImage(brand.emblemCream) && (
        <img
          src={brand.emblemCream.src}
          alt=""
          width="1600"
          height="756"
          draggable="false"
          className={cx(
            'pointer-events-none w-[46%] max-w-[210px] -translate-y-1 object-contain',
            paper ? 'opacity-[0.16]' : 'opacity-[0.13]',
          )}
        />
      )}
      {label && (
        <span
          className={cx(
            'absolute inset-x-0 bottom-0 px-4 pb-3 text-center font-label text-[10px] uppercase leading-4 tracking-[0.22em]',
            paper ? 'text-earthy-brown/60' : 'text-on-surface-variant/55',
          )}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/**
 * Media — the single image frame used across the site.
 *
 * @param {object}   image            Entry from src/data/images.js
 * @param {string}   className        Frame classes (aspect ratio, borders, rounding)
 * @param {string}   imgClassName     Extra classes for the <img> itself
 * @param {boolean}  priority         Eager-load above-the-fold imagery
 * @param {string}   placeholderLabel Caption on the empty state; '' hides it
 * @param {boolean}  zoom             Enable the subtle hover zoom
 * @param {boolean}  animate          Opt in to GSAP image reveal (default true)
 * @param {string}   tone             'dark' | 'paper' placeholder tone
 */
export function Media({
  image,
  className = '',
  imgClassName = '',
  priority = false,
  placeholderLabel = 'Image forthcoming',
  zoom = true,
  animate = true,
  tone = 'dark',
}) {
  const { src = '', alt = '', position } = image || {};
  const available = Boolean(src);

  return (
    <figure
      data-anim={animate ? 'media' : undefined}
      className={cx('group relative overflow-hidden bg-obsidian-black', className)}
    >
      <div
        data-anim={animate ? 'media-inner' : undefined}
        className="absolute inset-0"
      >
        {available ? (
          <img
            src={src}
            alt={alt}
            draggable="false"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            style={position ? { objectPosition: position } : undefined}
            className={cx(
              'h-full w-full object-cover',
              zoom && 'media-zoom',
              imgClassName,
            )}
          />
        ) : (
          <MediaPlaceholder label={placeholderLabel} tone={tone} />
        )}
      </div>
    </figure>
  );
}

export default Media;
