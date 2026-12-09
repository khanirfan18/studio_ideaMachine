import IdeaForm from '../components/IdeaForm.jsx'
import Results from '../components/Results.jsx'

function GeneratePage({
  result,
  isLoading,
  error,
  canRegenerate,
  selectedInputs,
  onSubmit,
  onRegenerate,
}) {
  return (
    <div className="flex flex-col items-start gap-6 lg:flex-row">
      <div className="w-full shrink-0 lg:w-[360px]">
        <IdeaForm
          isLoading={isLoading}
          selectedInputs={selectedInputs}
          onSubmit={onSubmit}
        />
      </div>
      <div className="w-full min-w-0 flex-1">
        <Results
          result={result}
          isLoading={isLoading}
          error={error}
          canRegenerate={canRegenerate}
          onRegenerate={onRegenerate}
        />
      </div>
    </div>
  )
}

export default GeneratePage
