import { SanitizedHighlights } from '../../interfaces/sanitized-config';
import { skeleton } from '../../utils';

const HighlightsCard = ({
  highlights,
  loading,
}: {
  highlights: SanitizedHighlights;
  loading: boolean;
}) => {
  return (
    <div className="card shadow-lg bg-base-100 hero-card overflow-hidden">
      <div className="card-body p-6 sm:p-8">
        {highlights.summary && (
          <div className="text-lg sm:text-xl font-semibold leading-snug text-base-content">
            {loading
              ? skeleton({ widthCls: 'w-full', heightCls: 'h-7' })
              : highlights.summary}
          </div>
        )}

        {highlights.stats.length !== 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
            {highlights.stats.map((stat, index) => (
              <div
                key={index}
                className="rounded-2xl bg-base-200/70 border border-base-300/60 px-4 py-3"
              >
                {loading ? (
                  <>
                    {skeleton({ widthCls: 'w-16', heightCls: 'h-7' })}
                    {skeleton({
                      widthCls: 'w-24',
                      heightCls: 'h-3',
                      className: 'mt-2',
                    })}
                  </>
                ) : (
                  <>
                    <div className="text-2xl font-bold text-gradient">
                      {stat.value}
                    </div>
                    <div className="text-xs text-base-content/70 mt-1 leading-tight">
                      {stat.label}
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}

        {highlights.interests.length !== 0 && (
          <div className="mt-5">
            <div className="text-xs uppercase tracking-widest text-base-content/50 mb-2">
              Research interests
            </div>
            <div className="flex flex-wrap gap-2">
              {loading
                ? skeleton({ widthCls: 'w-64', heightCls: 'h-6' })
                : highlights.interests.map((interest, index) => (
                    <span
                      key={index}
                      className="badge badge-outline badge-primary"
                    >
                      {interest}
                    </span>
                  ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HighlightsCard;
