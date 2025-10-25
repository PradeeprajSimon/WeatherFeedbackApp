const app = angular.module('app', []);

app.controller('MainController', function($scope, $http) {

    // Get weather for city
    $scope.getWeather = function() {
        if (!$scope.city) return alert("Please enter a city!");
        $http.get('http://localhost:3000/weather/' + $scope.city)
        .then(function(response){
            $scope.weather = response.data;
        }, function(error){
            alert(error.data.message || "Error fetching weather");
        });
    };

    // Load all feedback
    $scope.allFeedback = [];

    $scope.loadFeedback = function() {
        $http.get('http://localhost:3000/feedback')
        .then(function(response){
            $scope.allFeedback = response.data;
        });
    };

    // Submit new feedback
    $scope.submitFeedback = function() {
        if (!$scope.feedbackName || !$scope.feedbackText) return alert("Please fill all fields!");
        const newFeedback = { name: $scope.feedbackName, feedback: $scope.feedbackText };
        $http.post('http://localhost:3000/feedback', newFeedback)
        .then(function(response){
            alert(response.data.message);
            $scope.feedbackName = '';
            $scope.feedbackText = '';
            $scope.loadFeedback();
        });
    };

    $scope.loadFeedback();
});
