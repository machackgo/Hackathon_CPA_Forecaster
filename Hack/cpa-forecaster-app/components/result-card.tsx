import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ResultCardProps {
  result: { probability: number; message: string } | null
}

export default function ResultCard({ result }: ResultCardProps) {
  if (!result) {
    return (
      <Card className="h-full bg-muted/30">
        <CardHeader>
          <CardTitle>Forecast Results</CardTitle>
          <CardDescription>Submit the form to see predictions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-64">
            <p className="text-muted-foreground text-center">
              Fill out the project details on the left and click "Check Completion Chance" to generate a forecast.
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const getColor = (probability: number) => {
    if (probability >= 80) return 'text-green-600 dark:text-green-400'
    if (probability >= 60) return 'text-blue-600 dark:text-blue-400'
    if (probability >= 40) return 'text-yellow-600 dark:text-yellow-400'
    return 'text-red-600 dark:text-red-400'
  }

  const getBgColor = (probability: number) => {
    if (probability >= 80) return 'bg-green-50 dark:bg-green-950/20'
    if (probability >= 60) return 'bg-blue-50 dark:bg-blue-950/20'
    if (probability >= 40) return 'bg-yellow-50 dark:bg-yellow-950/20'
    return 'bg-red-50 dark:bg-red-950/20'
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Forecast Results</CardTitle>
        <CardDescription>Completion probability prediction</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className={`p-6 rounded-lg ${getBgColor(result.probability)}`}>
          <div className="text-center space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Completion Probability</p>
            <p className={`text-5xl font-bold ${getColor(result.probability)}`}>
              {result.probability}%
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-foreground">Forecast Analysis</h3>
          <p className="text-foreground leading-relaxed">{result.message}</p>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="space-y-3 text-sm">
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">80%+:</span> Excellent likelihood of completion
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">60-79%:</span> Good prospects with manageable risks
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">40-59%:</span> Moderate challenges to completion
            </p>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">&lt;40%:</span> Significant completion risks
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
